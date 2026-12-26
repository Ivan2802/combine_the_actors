artist_1 = document.querySelector(".a1")
artists_block = document.querySelector(".artists_list")
button = document.querySelector(".btn")
btn_add = document.querySelector(".btn_add")
result = document.querySelector(".result")

FEILDS_COUNTER = 2
const SERVER = import.meta.env.VITE_API_URL;
// const SERVER = "http://127.0.0.1:8000/"
// const SERVER = "https://combine-the-actors.de2.netrun.io/" - server nertrun

function make_request() {
    data_artist = {
        "artists": []
    }
    // all_artists_inputs = [...artists_block.children]
    all_artists_divs = [...artists_block.children]
    all_artists_inputs = []
    for (let i = 0; i < all_artists_divs.length; i++) {
        all_artists_inputs.push([...all_artists_divs[i].children][0])
    }
    all_artists_inputs.forEach(child => {
        data_artist["artists"].push(child.value)
    });
    fetch(SERVER + `get_artist`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data_artist)
    })
    .then((response) => {
        return response.json()
    })
    .then((data) => {
        fill_result(data)
    })
}

function fill_result(data) {
    result.innerHTML = '<h3>Here are their films together</h3>'
    data.forEach(el => {
        result.innerHTML += `${el}<br>`
    })
}

function add_field_for_name() {
    // new_field = document.createElement("input")
    // new_field.setAttribute("type", "text")
    // new_field.classList.add(`a${FEILDS_COUNTER}`)
    // FEILDS_COUNTER += 1
    // artists_block.appendChild(new_field)
    
    new_artist_block = document.createElement("div")
    new_artist_block.innerHTML = `
        <input type="text" class="a${FEILDS_COUNTER}">
        <input type="button" value="x" class="cross${FEILDS_COUNTER}">`
    artists_block.appendChild(new_artist_block)
    document.querySelector(`.cross${FEILDS_COUNTER}`).addEventListener("click", remove_field_for_name)
    FEILDS_COUNTER += 1

}

function remove_field_for_name() {
    this.previousElementSibling.remove()
    this.remove()
}


button.addEventListener("click", make_request)
btn_add.addEventListener("click", add_field_for_name)