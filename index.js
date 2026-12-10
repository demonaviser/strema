(function () {
  const { FluxDispatcher, React } = vendetta.metro.common;
  const { Forms } = vendetta.ui.components;
  const { useProxy } = vendetta.storage;
  const storage = vendetta.plugin.storage;

  const HIDDEN = "\u3164";
  let timer;

  storage.name ??= "Streaming";
  storage.url ??= "https://twitch.tv/yourname";
  storage.hidden ??= false;

  function setStreaming() {
    FluxDispatcher.dispatch({
      type: "LOCAL_ACTIVITY_UPDATE",
      socketId: "StreamingStatus",
      activity: {
        name: storage.hidden ? HIDDEN : storage.name,
        type: 1,
        url: storage.url,
        application_id: "0",
      },
    });
  }

  function clear() {
    FluxDispatcher.dispatch({
      type: "LOCAL_ACTIVITY_UPDATE",
      socketId: "StreamingStatus",
      activity: null,
    });
  }

  function Settings() {
    useProxy(storage);
    const h = React.createElement;
    return h(
      React.Fragment,
      null,
      h(Forms.FormInput, {
        title: "اسم الحالة",
        value: storage.name,
        onChange: (v) => { storage.name = v; setStreaming(); },
      }),
      h(Forms.FormInput, {
        title: "الرابط (twitch.tv أو youtube.com)",
        value: storage.url,
        onChange: (v) => { storage.url = v; setStreaming(); },
      }),
      h(Forms.FormSwitchRow, {
        label: "إخفاء الاسم",
        value: storage.hidden,
        onValueChange: (v) => { storage.hidden = v; setStreaming(); },
      })
    );
  }

  return {
    onLoad() {
      setStreaming();
      timer = setInterval(setStreaming, 30000);
    },
    onUnload() {
      clearInterval(timer);
      clear();
    },
    settings: Settings,
  };
})()
