const TEMPO_DE_JOGO = 15; // segundos
const VIDAS = 3;

// Tempo, em milissegundos, que cada mosquito fica na tela
const INTERVALO_POR_NIVEL = {
	normal: 1500,
	dificil: 1000,
	chucknorris: 750
}

const palco = document.getElementById('palco')
const painelVidas = document.getElementById('vidas')
const visorTempo = document.getElementById('cronometro')

const nivel = new URLSearchParams(window.location.search).get('nivel')
const intervalo = INTERVALO_POR_NIVEL[nivel] || INTERVALO_POR_NIVEL.normal

let tempo = TEMPO_DE_JOGO
let vidas = VIDAS
let mosquito = null

function sortear(limite) {
	return Math.floor(Math.random() * limite)
}

function criarMosquito() {
	const tamanho = 50 + sortear(3) * 20 // 50, 70 ou 90 px

	mosquito = document.createElement('img')
	mosquito.src = 'imagens/mosca.svg'
	mosquito.alt = 'Mosquito'
	mosquito.className = 'mosquito'
	mosquito.draggable = false
	mosquito.style.width = tamanho + 'px'
	mosquito.style.left = sortear(Math.max(1, palco.clientWidth - tamanho)) + 'px'
	mosquito.style.top = sortear(Math.max(1, palco.clientHeight - tamanho)) + 'px'
	if (sortear(2)) mosquito.classList.add('espelhado')

	// pointerdown responde no toque, sem esperar soltar o dedo ou o botão
	mosquito.addEventListener('pointerdown', matarMosquito)
	palco.appendChild(mosquito)
}

function matarMosquito() {
	mosquito.remove()
	mosquito = null
}

function perderVida() {
	vidas--
	painelVidas.children[VIDAS - 1 - vidas].src = 'imagens/coracao_vazio.svg'
	painelVidas.setAttribute('aria-label', `${vidas} vidas restantes`)
}

function terminar(pagina) {
	clearInterval(cronometro)
	clearInterval(geradorDeMosquitos)
	window.location.replace(pagina)
}

const geradorDeMosquitos = setInterval(() => {
	// Se o mosquito anterior ainda está na tela, ele escapou
	if (mosquito) {
		matarMosquito()
		perderVida()
		if (vidas === 0) return terminar('fim_de_jogo.html')
	}
	criarMosquito()
}, intervalo)

const cronometro = setInterval(() => {
	tempo--
	visorTempo.textContent = tempo
	if (tempo === 0) terminar('vitoria.html')
}, 1000)

visorTempo.textContent = tempo
criarMosquito()
