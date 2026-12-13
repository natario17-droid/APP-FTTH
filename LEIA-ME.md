# Consultas de FTTH AM — projeto para gerar o APK

Este pacote NÃO contém o APK pronto. O GitHub compila para você, de graça, em 5 a 10 minutos.

1. Crie uma conta em github.com e um repositório **privado** (botão "New").
2. Descompacte este zip, abra o repositório e use **Add file > Upload files**. Arraste TODO o conteúdo,
   incluindo a pasta `.github` (no Mac ela fica oculta: Cmd+Shift+. mostra).
   Se a pasta `.github` não subir, crie o arquivo manualmente em **Add file > Create new file** com o nome
   `.github/workflows/apk.yml` e cole o conteúdo do arquivo de mesmo nome deste pacote.
3. Abra a aba **Actions**, escolha **Gerar APK** e toque em **Run workflow**.
4. Quando ficar verde, abra a execução e baixe o arquivo **NETWIN-AM-apk** (um zip com `app-debug.apk`).
5. Envie o APK ao celular e instale (permita "instalar apps desconhecidos" para o app que abriu o arquivo).
6. No app: **Importar** > NETWIN_AM_app.csv, depois NETWIN_AM_cdoe_esquematico.csv.

Os dados dos clientes NÃO estão neste pacote; eles só entram pelo botão Importar, dentro do aparelho.
É um APK de teste (debug), adequado para uso interno. Se a compilação falhar, envie a mensagem de erro do passo "Compilar".
