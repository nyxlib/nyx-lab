/*--------------------------------------------------------------------------------------------------------------------*/

use std::io;

use std::path::PathBuf;

use std::process::{Command, Output};

/*--------------------------------------------------------------------------------------------------------------------*/

use serde::Serialize;

use tauri::AppHandle;

use tauri::ipc::InvokeError;

use tauri::async_runtime::spawn_blocking;

use tauri_plugin_dialog::{DialogExt, MessageDialogButtons};

/*--------------------------------------------------------------------------------------------------------------------*/
/* STRUCTURES                                                                                                         */
/*--------------------------------------------------------------------------------------------------------------------*/

#[derive(Serialize)]
pub struct CommandResult
{
    stdout: String,
    stderr: String,
    code: Option<i32>,
}

/*--------------------------------------------------------------------------------------------------------------------*/
/* HELPERS                                                                                                            */
/*--------------------------------------------------------------------------------------------------------------------*/

fn run(app: AppHandle, cmd: PathBuf, args: Vec<String>) -> io::Result<Output>
{
    /*----------------------------------------------------------------------------------------------------------------*/

    #[cfg(unix)]
    let cmd = if cmd.is_absolute() { cmd.canonicalize()? } else { cmd };

    /*----------------------------------------------------------------------------------------------------------------*/

    let confirmed = app.dialog()
        .message(format!("Run {cmd:?} with these arguments?\n\n{args:?}"))
        .title("Nyx Lab")
        .buttons(MessageDialogButtons::OkCancel)
        .blocking_show()
    ;

    if !confirmed
    {
        return Err(io::Error::other("Execution cancelled."));
    }

    /*----------------------------------------------------------------------------------------------------------------*/

    Command::new(cmd).args(args).output()

    /*----------------------------------------------------------------------------------------------------------------*/
}

/*--------------------------------------------------------------------------------------------------------------------*/
/* COMMANDS                                                                                                           */
/*--------------------------------------------------------------------------------------------------------------------*/

#[tauri::command]
pub async fn exec(app: AppHandle, cmd: PathBuf, args: Vec<String>) -> Result<CommandResult, InvokeError>
{
    /*----------------------------------------------------------------------------------------------------------------*/

    let result = spawn_blocking(move || run(app, cmd, args)).await.map_err(InvokeError::from_error)?;

    /*----------------------------------------------------------------------------------------------------------------*/

    Ok(match result
    {
        Ok(output) => CommandResult {
            stdout: String::from_utf8_lossy(&output.stdout).into_owned(),
            stderr: String::from_utf8_lossy(&output.stderr).into_owned(),
            code: output.status.code(),
        },

        Err(e) => CommandResult {
            stdout: String::new(),
            stderr: e.to_string(),
            code: Some(-1),
        },
    })

    /*----------------------------------------------------------------------------------------------------------------*/
}

/*--------------------------------------------------------------------------------------------------------------------*/
