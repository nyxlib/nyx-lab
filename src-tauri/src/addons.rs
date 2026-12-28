/*--------------------------------------------------------------------------------------------------------------------*/

use std::time::Duration;

use tokio::time::timeout;

/*--------------------------------------------------------------------------------------------------------------------*/

use tauri::ipc::InvokeError;

use tauri::async_runtime::spawn;

use tauri::http::{Method, Request, Response, StatusCode};

use tauri::{App, Wry, State, Manager, UriSchemeContext, UriSchemeResponder};

/*--------------------------------------------------------------------------------------------------------------------*/

use crate::cache::{Cache, CachedFile};

/*--------------------------------------------------------------------------------------------------------------------*/
/* INITIALIZATION                                                                                                     */
/*--------------------------------------------------------------------------------------------------------------------*/

pub fn init_cache(app: &mut App) -> Result<(), Box<dyn std::error::Error>>
{
    /*----------------------------------------------------------------------------------------------------------------*/

    let local_dir = app.path().app_local_data_dir()?;

    app.manage(Cache::new(&local_dir)?);

    /*----------------------------------------------------------------------------------------------------------------*/

    Ok(())
}

/*--------------------------------------------------------------------------------------------------------------------*/
/* PROTOCOL                                                                                                           */
/*--------------------------------------------------------------------------------------------------------------------*/

fn response(status: StatusCode, mime: &str, data: Vec<u8>) -> Response<Vec<u8>>
{
    Response::builder()
        .status(status)
        .header("Content-Type", mime)
        .header("Cache-Control", "no-store")
        .header("Access-Control-Allow-Origin", "*")
        .body(data)
        .expect("Invalid addon response")
}

/*--------------------------------------------------------------------------------------------------------------------*/

async fn get_response(cache: &Cache, request: &Request<Vec<u8>>) -> Response<Vec<u8>>
{
    /*----------------------------------------------------------------------------------------------------------------*/

    let uri = request.uri();

    let pathname = match (request.method(), uri.host(), uri.path().strip_prefix("/addons/"))
    {
        (&Method::GET, Some("localhost"), Some(path)) => path,
        _ => return response(StatusCode::NOT_FOUND, "text/plain", Vec::new()),
    };

    /*----------------------------------------------------------------------------------------------------------------*/
    /* WEBVIEW TIMEOUT                                                                                                */
    /*----------------------------------------------------------------------------------------------------------------*/

    let seconds = if cfg!(target_os = "android") { 7 } else { 120 };

    /*----------------------------------------------------------------------------------------------------------------*/

    match timeout(Duration::from_secs(seconds), cache.read_file(pathname)).await
    {
        Ok(Ok((mime, data))) => response(StatusCode::OK, &mime, data),

        Ok(Err(e)) => {

            eprintln!("Failed to load '{}': {}", pathname, e);

            response(StatusCode::BAD_GATEWAY, "text/plain", Vec::new())
        }

        Err(_) => response(StatusCode::GATEWAY_TIMEOUT, "text/plain", Vec::new()),
    }

    /*----------------------------------------------------------------------------------------------------------------*/
}

/*--------------------------------------------------------------------------------------------------------------------*/

pub fn handle_request(ctx: UriSchemeContext<'_, Wry>, request: Request<Vec<u8>>, responder: UriSchemeResponder)
{
    /*----------------------------------------------------------------------------------------------------------------*/

    let app = ctx.app_handle().clone();

    /*----------------------------------------------------------------------------------------------------------------*/

    spawn(async move {

        let cache = app.state::<Cache>();

        responder.respond(get_response(&cache, &request).await);
    });

    /*----------------------------------------------------------------------------------------------------------------*/
}

/*--------------------------------------------------------------------------------------------------------------------*/
/* COMMANDS                                                                                                           */
/*--------------------------------------------------------------------------------------------------------------------*/

#[tauri::command]
pub async fn prepare_addon_file(cache: State<'_, Cache>, pathname: String) -> Result<(), InvokeError>
{
    cache.prepare_file(&pathname).await.map_err(InvokeError::from_anyhow)?;

    Ok(())
}

/*--------------------------------------------------------------------------------------------------------------------*/

#[tauri::command]
pub async fn delete_cached_file(cache: State<'_, Cache>, pathname: String) -> Result<(), InvokeError>
{
    cache.delete_file(&pathname).await.map_err(InvokeError::from_anyhow)
}

/*--------------------------------------------------------------------------------------------------------------------*/

#[tauri::command]
pub async fn delete_cached_files(cache: State<'_, Cache>) -> Result<(), InvokeError>
{
    cache.delete_files().await.map_err(InvokeError::from_anyhow)
}

/*--------------------------------------------------------------------------------------------------------------------*/

#[tauri::command]
pub async fn list_cached_files(cache: State<'_, Cache>) -> Result<Vec<CachedFile>, InvokeError>
{
    cache.list_files().await.map_err(InvokeError::from_anyhow)
}

/*--------------------------------------------------------------------------------------------------------------------*/
