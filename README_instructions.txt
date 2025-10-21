Arquivos gerados:
- index.html                 (site pronto, fundo claro)
- ebook-invest-simples.pdf   (eBook - download)
- logo-fox.svg               (logotipo vetorial)
- logo-fox-square.png        (512x512 PNG)
- apps-script.gs             (Apps Script para Google Sheets)
 
Instruções rápidas:
1) Faça upload de todos os arquivos no seu host (mesmo diretório).
2) Crie uma planilha no Google Sheets e copie o Spreadsheet ID (parte do URL entre /d/ e /edit).
3) No Apps Script (Extensions -> Apps Script) cole apps-script.gs, substitua REPLACE_WITH_SPREADSHEET_ID pelo ID.
4) Deploy -> New deployment -> Web app. Execute as: Me. Who has access: Anyone.
5) Copie o Web App URL e substitua o valor da variável SCRIPT_URL em index.html (linha near 'const SCRIPT_URL').
6) No painel AdSense, crie blocos e substitua os data-ad-slot em index.html pelos seus IDs reais.
7) Sirva via HTTPS para melhor compatibilidade com AdSense.
