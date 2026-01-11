const elBox=document.querySelector(".box")

fetch("https://jsonplaceholder.typicode.com/posts")
.then((res)=>res.json())
.then((data)=>remderPosts(data))
.catch((error)=>console.log(error))

function remderPosts(data){
for (const element of data) {
    const html=`
    <li class="bg-dark-subtle p-3 w-25">
        <h4>${element.title}</h4>
        <p>${element.body}</p>
    </li>
    `
    elBox.insertAdjacentHTML("beforeend",html)
}
}

const elComments=document.querySelector(".comments")

fetch("https://jsonplaceholder.typicode.com/comments")
.then((res)=>res.json())
.then((data)=>remdercomments(data))
.catch((error)=>console.log(error))

function remdercomments(data){
for (const element of data) {
    const html=`
    <li class="bg-dark-subtle p-3 w-25">
        <h4>${element.name}</h4>
        <p>${element.email}</p>
        <p>${element.body}</p>
    </li>
    `
    elComments.insertAdjacentHTML("beforeend",html)
}
}

const elAlbom=document.querySelector(".albom")

fetch("https://jsonplaceholder.typicode.com/albums")
.then((res)=>res.json())
.then((data)=>remderAlbom(data))
.catch((error)=>console.log(error))

function remderAlbom(data){
console.log(data);
for (const element of data) {
    const html=`
    <li class="bg-dark-subtle p-3 w-25">
        <h4>${element.title}</h4>
    </li>
    `
    elAlbom.insertAdjacentHTML("beforeend",html)
}
}


const elPhotos = document.querySelector(".photos")

fetch("https://jsonplaceholder.typicode.com/photos")
  .then(res => res.json())
  .then(data => renderPhotos(data))
  .catch(error => console.log(error))

function renderPhotos(data) {
  for (const element of data) {
    const html = `
      <li class="bg-dark-subtle p-3 w-25">
        <h4>${element.title}</h4>
        <p>${element.url}</p>
        <p>${element.thumbnailUrl}</p>
      </li>
    `
    elPhotos.insertAdjacentHTML("beforeend", html)
  }
}

const elTodos = document.querySelector(".todos")

fetch("https://jsonplaceholder.typicode.com/todos")
  .then(res => res.json())
  .then(data => renderTodos(data))
  .catch(error => console.log(error))

function renderTodos(data) {
  for (const element of data) {
    const html = `
      <li class="bg-dark-subtle p-3 w-25">
        <h4>${element.title}</h4>
        <p>${element.completed}</p>
      </li>
    `
    elTodos.insertAdjacentHTML("beforeend", html)
  }
}

const elUser = document.querySelector(".user")

fetch("https://jsonplaceholder.typicode.com/users")
  .then(res => res.json())
  .then(data => renderUser(data))
  .catch(error => console.log(error))

function renderUser(data) {
    console.log(data);
    
  for (const element of data) {
    const html = `
      <li class="bg-dark-subtle p-3 w-25">
        <h4>${element.name}</h4>
        <h4>${element.username}</h4>
        <p>${element.email}</p>
        <p>${element.address.street}</p>
        <p>${element.address.city}</p>
      </li>
    `
    elUser.insertAdjacentHTML("beforeend", html)
  }
}