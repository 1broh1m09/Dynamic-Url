const btn = document.getElementById("btn");
const input = document.getElementById("searchput");
const box = document.getElementById("box");

btn.addEventListener("click", () => {
    let name = input.value.trim();
    if (!name) {
        alert("Ism kiriting!");
        return;
    }

    let API = `https://api.nationalize.io?name=${name}`;

    fetch(API)
        .then(res => res.json())
        .then(data => {
            console.log(data);


            let html = `<h2>Results for <b>${data.name}</b></h2><ol>`;
            data.country.forEach((item, index) => {
                let percent = (item.probability * 100).toFixed(2);
                html += `<li>${index + 1}. ${item.country_id} - ${percent}%</li>`;
            });
            html += "</ol>";

            box.innerHTML = `
        <h1>Guess nationality by name</h1>
        <div class="row">
          <input id="searchput" class="searchput" type="text" placeholder="Enter a name">
          <button class="btn" id="btn">Submit</button>
        </div>
        ${html}
      `;
        })
        .catch(err => {
            console.error("Xatolik:", err);
            box.innerHTML += "<p style='color:red'>Xatolik yuz berdi!</p>";
        });
});
