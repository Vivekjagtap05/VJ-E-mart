document.querySelectorAll(".card").forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const x =
            e.offsetX / card.offsetWidth - .5;

        const y =
            e.offsetY / card.offsetHeight - .5;

        card.style.transform =
            `
rotateY(${x*30}deg)
rotateX(${-y*30}deg)
`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "rotateY(0deg) rotateX(0deg)";

    });

});