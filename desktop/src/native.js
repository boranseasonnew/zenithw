'use strict';
(() => {
  if (!window.__TAURI__) return;
  const invoke = channel => (...args) => window.__TAURI__.core.invoke('dispatch', { channel, args });
  const listen = channel => callback => {
    const subscription = window.__TAURI__.event.listen(channel, event => callback(event.payload));
    subscription.catch(error => console.error('Desktop event subscription failed:', error));
    return () => subscription.then(unlisten => unlisten());
  };
  window.zenith = Object.freeze({
    settings: { get: invoke('settings:get'), save: invoke('settings:save'), export: invoke('settings:export'), import: invoke('settings:import') },
    profiles: { list: invoke('profiles:list'), save: invoke('profiles:save'), load: invoke('profiles:load') },
    scripts: { get: invoke('scripts:get'), choose: invoke('scripts:choose'), clear: invoke('scripts:clear') },
    history: { get: invoke('history:get'), open: invoke('history:open'), remove: invoke('history:remove') },
    appInfo: invoke('app:info'), checkAppUpdate: invoke('app:checkUpdate'), openAppRelease: invoke('app:openRelease'), openExternal: invoke('app:external'),
    pickFolder: invoke('folder:choose'), inspect: invoke('media:inspect'), cancelInspect: invoke('media:cancelInspect'), playlist: invoke('media:playlist'),
    exportMedia: invoke('studio:export'), waveform: invoke('studio:waveform'), editorSource: invoke('studio:source'), closeSource: invoke('studio:close'),
    start: invoke('download:start'), cancel: invoke('download:cancel'),
    openDownloads: invoke('folder:open'), tools: invoke('app:tools'), updateYtDlp: invoke('engine:update'),
    cookies: { login: invoke('cookies:login'), save: invoke('cookies:save'), clear: invoke('cookies:clear'), import: invoke('cookies:import') },
    onDownload: listen('download:event'), onCookiesUpdated: listen('cookies:updated'), onEngineUpdated: listen('engine:updated')
  });
})();
