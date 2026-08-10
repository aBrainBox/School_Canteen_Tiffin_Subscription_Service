const fs = require('fs');
const files = fs.readdirSync('.').filter(f => f.endsWith('.html'));

for(let f of files) {
    let content = fs.readFileSync(f, 'utf8');
    let idx = content.indexOf('M23 3a10.9 10.9');
    if (idx !== -1) {
        // find previous <svg
        let startIdx = content.lastIndexOf('<svg', idx);
        // find next </svg>
        let endIdx = content.indexOf('</svg>', idx) + 6;
        
        if (startIdx !== -1 && endIdx > 6) {
            let widthMatch = content.substring(startIdx, endIdx).match(/width="(\d+)"/);
            let width = widthMatch ? widthMatch[1] : '24';
            
            let xSvg = `<svg width="${width}" height="${width}" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/>
</svg>`;
            
            content = content.substring(0, startIdx) + xSvg + content.substring(endIdx);
            fs.writeFileSync(f, content);
            console.log('Updated ' + f);
        }
    }
}
