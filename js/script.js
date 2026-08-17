// OBJETIVO: dar comportamento ao site do GTA VI com JavaScript.

// Passos:
// 1. MENU QUE SOME AO ROLAR
//    - achar o menu no HTML
//    - escutar o evento de rolagem da janela
//    - se a página desceu mais de 50px, adicionar a classe "menu-rolado"
//    - se voltou pro topo, remover a classe

// 2. BLOCOS QUE APARECEM
//    - achar todos os elementos com a classe "aparecer"
//    - avisar quando cada um entrar na tela
//    - ao entrar, adicionar a classe "visivel"

// 3. VÍDEO QUE ANDA COM O SCROLL
//    - achar o vídeo da capa
//    - prender a capa na tela enquanto a pessoa rola
//    - sumir com o conteúdo da capa e revelar o vídeo
//    - avançar o tempo do vídeo conforme o scroll

const menu = document.getElementById("menu");
const blocos = document.querySelectorAll(".aparecer");
const video = document.querySelector(".capa-video");


const capa = document.querySelector(".capa");
const capaConteudo = document.querySelector(".capa-conteudo");
const capaBarra = document.querySelector(".capa-barra");
const capaSeta = document.querySelector(".capa-seta");
const botaoVerAgora = document.querySelector(".card-video-botao");

if (menu) {
    window.addEventListener("scroll", function () {
        if (window.scrollY > 50) {
            menu.classList.add("menu-rolado");
        } else {
            menu.classList.remove("menu-rolado");
        }
    });
}

if (blocos.length) {
    const observador = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (entrada) {
            if (entrada.isIntersecting) {
                entrada.target.classList.add("visivel");
            }
        });
    });

    blocos.forEach(function (bloco) {
        observador.observe(bloco);
    });
}

if (window.gsap && video && capa && capaConteudo && capaBarra && capaSeta) {
    video.muted = true;
    video.playsInline = true;
    video.autoplay = true;
    video.loop = true;
    video.setAttribute("playsinline", "true");
    video.setAttribute("autoplay", "true");
    video.setAttribute("muted", "true");

    let heroAnimado = false;

    const mostrarVideo = function () {
        if (heroAnimado) return;

        heroAnimado = true;

        gsap.to(video, {
            opacity: 1,
            duration: 1.4,
            ease: "power3.out"
        });

        gsap.to([capaConteudo, capaBarra, capaSeta], {
            opacity: 0,
            y: -30,
            scale: 0.97,
            duration: 1.2,
            ease: "power3.out"
        });

        gsap.to(capa, {
            minHeight: "60vh",
            duration: 1.2,
            ease: "power3.inOut"
        });
    };

    const voltarCapa = function () {
        if (!heroAnimado) return;

        heroAnimado = false;

        gsap.to(video, {
            opacity: 0,
            duration: 0.8,
            ease: "power2.out"
        });

        gsap.to([capaConteudo, capaBarra, capaSeta], {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.9,
            ease: "power3.out"
        });

        gsap.to(capa, {
            minHeight: "100vh",
            duration: 0.9,
            ease: "power3.inOut"
        });
    };

    const tocarVideo = function () {
        if (!video || !video.play) return;

        if (video.readyState >= 2) {
            video.currentTime = 0;
        }

        const playPromise = video.play();

        if (playPromise && typeof playPromise.catch === "function") {
            playPromise.catch(function () {
                setTimeout(tocarVideo, 250);
            });
        }
    };

    if (botaoVerAgora) {
        botaoVerAgora.addEventListener("click", function (event) {
            event.preventDefault();

            if (window.scrollY > 0) {
                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });
            }

            setTimeout(function () {
                mostrarVideo();
                tocarVideo();
            }, 250);
        });
    }

    window.addEventListener("wheel", function (event) {
        if (event.deltaY > 0) {
            mostrarVideo();
        } else if (event.deltaY < 0) {
            voltarCapa();
        }
    }, { passive: true });

    window.addEventListener("load", function () {
        setTimeout(function () {
            tocarVideo();
            setTimeout(function () {
                mostrarVideo();
            }, 100);
        }, 200);
    });

    video.addEventListener("loadeddata", function () {
        setTimeout(function () {
            tocarVideo();
        }, 200);
    }, { once: true });
    video.addEventListener("canplay", function () {
        setTimeout(function () {
            tocarVideo();
        }, 200);
    }, { once: true });

    gsap.set(video, { opacity: 1 });
    gsap.set([capaConteudo, capaBarra, capaSeta], {
        opacity: 1,
        y: 0,
        scale: 1
    });
    gsap.set(capa, { minHeight: "100vh" });
}

