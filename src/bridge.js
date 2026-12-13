import { Capacitor } from '@capacitor/core';
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { Browser } from '@capacitor/browser';
import { Geolocation } from '@capacitor/geolocation';
if (Capacitor.isNativePlatform()) {
  window.NB = {
    async salvar(nome, texto) {
      const r = await Filesystem.writeFile({ path: nome, data: texto, directory: Directory.Cache, encoding: Encoding.UTF8 });
      await Share.share({ title: nome, url: r.uri, dialogTitle: 'Salvar ou enviar o arquivo' });
    },
    abrir(url) { return Browser.open({ url }); },
    gps() { return Geolocation.getCurrentPosition({ enableHighAccuracy: true, timeout: 20000, maximumAge: 0 }); }
  };
}
