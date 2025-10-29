
export const normalizeDropboxUrl = (url: string)=> {
    
url = url.replace(
      'https://www.dropbox.com',
      'https://dl.dropboxusercontent.com',
    );

    url = url.replace(
      'dl=0',
      'raw=1',
    );
    url = url.replace(
      'dl=1',
      'raw=1',
    );

    return url;
} 


 