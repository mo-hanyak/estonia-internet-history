const page = document.body.dataset.page;

fetch("data/content.json")
.then(response => response.json())
.then(data => {
    renderPage(data[page]);
});

function renderPage(pageData){

    const container = document.getElementById("content");

    if(pageData.sections){

        pageData.sections.forEach(section => {

            const sectionDiv = document.createElement("div");

            const heading = document.createElement("h2");
            heading.textContent = section.heading;
            sectionDiv.appendChild(heading);


            if(section.image){

                if(Array.isArray(section.image)){

                    section.image.forEach(imgData => {

                        const img = document.createElement("img");
                        img.src = imgData.src;
                        img.alt = imgData.alt;
                        sectionDiv.appendChild(img);

                    });

                } else {

                    const img = document.createElement("img");
                    img.src = section.image;
                    img.alt = section.alt;
                    sectionDiv.appendChild(img);

                }

            }

            if(section.paragraphs){

                section.paragraphs.forEach(p => {

                    const paragraph = document.createElement("p");
                    paragraph.textContent = p;
                    sectionDiv.appendChild(paragraph);

                });

            }

            if(section.points){

                const ul = document.createElement("ul");

                section.points.forEach(point => {

                    const li = document.createElement("li");
                    li.textContent = point;
                    ul.appendChild(li);

                });

                sectionDiv.appendChild(ul);

            }

            if(section.closing){

                const closing = document.createElement("p");
                closing.textContent = section.closing;
                sectionDiv.appendChild(closing);

            }


            container.appendChild(sectionDiv);

        });

    }

    if(pageData.sources){

        const ul = document.createElement("ul");

        pageData.sources.forEach(source => {

            const li = document.createElement("li");
            li.textContent = source;
            ul.appendChild(li);

        });

        container.appendChild(ul);

    }

}

function toggleMenu(){

    const nav = document.querySelector("nav");
    nav.classList.toggle("show");

}