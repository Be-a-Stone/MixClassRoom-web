// 书店对话分镜示意（两帧翻转表示越轴/修正），移植自上游 docs/product/demo-v2/index.html 的 film()
let uid = 0

export function nextFilmId() {
  return 'g' + ++uid
}

export function filmSvg(flip = false, near = false, k = 'g0') {
  const shelves = [0, 645]
    .map((x, z) => {
      const books = Array.from({ length: 5 }, (_, j) => {
        const y = 67 + j * 80
        return (
          Array.from({ length: 14 }, (_, i) => {
            const h = 32 + ((i * 17 + z * 11 + j * 9) % 32)
            const fill = ['#173b40', '#2b5153', '#aa7455', '#8c5942', '#b29d78', '#4f7067', '#504641'][(i + 3 * j + z) % 7]
            return `<g transform="translate(${5 + i * 10} ${y - h})"><rect width="9" height="${h}" fill="${fill}"/><path d="M1 5h7M1 8h7" stroke="#edd5a8" opacity=".52"/></g>`
          }).join('') +
          `<path d="M0 ${y}h155" stroke="#543931" stroke-width="7"/><path d="M0 ${y - 4}h155" stroke="#d89b6c" stroke-width="2"/>`
        )
      }).join('')
      return `<g transform="translate(${x} -4)"><rect width="155" height="450" fill="#10232d"/>${books}</g>`
    })
    .join('')

  const lamp = (x) =>
    `<g transform="translate(${x} 0)"><path d="M0 0V72" stroke="#323332" stroke-width="4"/><circle cy="94" r="20" fill="#fff7b8"/><path d="M-53 101Q-41 82-10 72V64H10v8Q41 82 53 101" fill="#23363a"/><ellipse rx="49" ry="4" cy="101" fill="#ffdfa4"/></g>`

  const actor = (b) =>
    `<g transform="${b ? 'translate(800 6) scale(-1 1)' : ''}"><path d="M116 450Q112 330 171 297L224 265 277 275 294 301Q312 325 327 401L379 450Z" fill="${b ? '#256964' : '#b7492b'}"/><path d="M224 223L211 276 271 305 277 252" fill="#bb6548"/><path d="M194 185C196 112 289 125 293 170L294 191 309 213 295 217 298 229 294 234Q297 259 279 258L242 247Q211 240 194 185" fill="#eda06d"/><path d="M268 150Q288 152 293 175L295 192 309 213 295 217 298 229 294 234Q297 259 279 258L269 255 278 218 259 190Z" fill="#ffbf80"/><path d="M273 194q6 2 14-1M273 185q9-5 15-1" fill="none" stroke="#48332a" stroke-width="3"/><path d="M286 229l11-1m-10 3 7 1" stroke="#984733" stroke-width="2"/><path d="${
      b
        ? 'M187 233Q153 186 176 156L166 152Q180 131 197 132L192 125Q239 100 280 128 307 130 301 163L293 158Q274 183 254 180L267 167Q243 170 242 196L231 201Q225 224 205 241Z'
        : 'M183 257Q152 227 174 165Q183 125 214 122C232 104 297 111 297 164Q277 168 266 151Q270 171 246 182L238 208Q240 243 270 264L241 258Q219 284 169 273Z'
    }" fill="#182735"/><ellipse cx="232" cy="204" rx="10" ry="15" fill="#e69366"/><path d="M230 202q8-8 5 6" fill="none" stroke="#a95138" stroke-width="2"/>${
      b
        ? '<path d="M274 191h25l-3 16h-17q-5-3-5-16Zm0 2-32-3" stroke="#18363b" fill="none" stroke-width="3"/>'
        : '<circle cx="233" cy="218" r="4" fill="#ffd77f"/><path d="M229 124q-25 4-39 34m29-20q-20 19-22 39" stroke="#614039" stroke-width="3" fill="none"/>'
    }<path d="M177 291L210 270 271 288 281 271 304 321 331 397 392 418 392 450 239 450 195 364Z" fill="${b ? '#378b7e' : '#de5d2b'}"/><path d="M266 288l8 162 21-89 2-57-15-29" fill="#efcda1"/><path d="M184 285L209 269 267 289 284 421 243 343 250 332Z" fill="${
      b ? '#69afa0' : '#ff8647'
    }"/><path d="M156 450Q144 332 202 333Q244 336 252 396L304 436 357 450" fill="${b ? '#235650' : '#a83e2a'}"/><path d="M212 334Q244 336 252 396L304 436 357 450" stroke="${b ? '#55b9a0' : '#ff9761'}" stroke-width="5" fill="none"/></g>`

  return (
    `<defs><linearGradient id="${k}" x2=".16" y2="1"><stop stop-color="#6a9fa0"/><stop offset=".48" stop-color="#ffda91"/><stop offset="1" stop-color="#e68c56"/></linearGradient></defs>` +
    `<g transform="${flip ? 'translate(800 0) scale(-1 1)' : ''}"><g transform="${near ? 'translate(-148 -93) scale(1.37)' : ''}">` +
    `<rect width="800" height="450" fill="url(#${k})"/><circle cx="455" cy="157" r="66" fill="#fff0ac"/><path d="M116 267V186L216 143 328 198V245L467 187V252L575 153 710 210V450H110Z" fill="#88755a" opacity=".72"/><path d="M115 345V267L295 206 415 272 502 232 678 273V410Z" fill="#42605c"/><path d="M155 0H645V432H155zM334 0V412M510 0V412M150 118H650M150 318H650" stroke="#223938" stroke-width="11" fill="none"/>` +
    shelves +
    lamp(247) +
    lamp(560) +
    '<path d="M0 342H800V450H0Z" fill="#1e353b"/>' +
    actor(false) +
    actor(true) +
    '<path d="M0 420H800V450H0Z" fill="#302b2c"/><path d="M315 423l26-20 64 3 49-5 38 22Z" fill="#ffe4b6"/><path d="M405 407v16" stroke="#a4866f" stroke-width="3"/></g></g>'
  )
}
