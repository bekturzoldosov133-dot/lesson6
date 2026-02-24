// // const mark = document.querySelector("#mark");
// // const btn = document.querySelector("#btn");
// // const container = document.querySelector(".container");
// l
// // btn.addEventListener("click", () => {
// //   let obj = {
// //     mark: mark.value,
// //     id: Date.now(),
// //   };
// //   let data = JSON.pars(localStorage.getItem("contact")) || [];
// //   data.push(obj);
// //   localStorage.setItem("contact", JSON.stringify(data));

// //   mark.value = "";
// //   readProduct();
// // });

// // function readProduct() {
// //   container.innerHTML = "";
// //   let data = JSON.parse(localStorage.getItem("contact")) || [];
// //   data.forEach((el) => {
// //     const name = document.createElement("h2");
// //     const div = document.createElement("div");
// //     const deleit = document.createElement("button");
// //     const editBtn = document.createElement("button");

// //     name.textContent = el.name;
// //     deleit.textContent = "delete";
// //     editBtn.textContent = "edit";
// //     div.append(name, editBtn, deleit);
// //     container.append(div);

// //     editBtn.addEventListener("click", () => {
// //       editProduct(el.id);
// //     });

// //     deleit.addEventListener("click", () => {
// //       deleteProduct(el.id);
// //     });
// //   });
// // }

// // function editProduct(id) {
// //   let data = JSON.parse(localStorage.getItem("contact")) || [];
// //   const el = data.find((item) => item.id === id);
// //   name.value = el.name;

// //   deleteProduct(el.id);
// // }

// // function deleteProduct(id) {
// //   let data = JSON.parse(localStorage.getItem("contact")) || [];
// //   data = data.filter((el) => el.id !== id);
// //   localStorage.setItem("contact", JSON.stringify(data));
// //   readProduct();
// // }
// // readProduct();

// // const mark = document.querySelector("#mark");
// // const btn = document.querySelector("btn");
// // const container = document.querySelector("container");

// // btn.addEventListener("click", () => {
// //   let obj = {
// //     mark: mark.value,
// //     id: Date.now(),
// //   };
// //   let data = JSON.parse(localStorage.getItem("contacr")) || [];
// //   data.push(obj);
// //   localStorage.setItem("contact", JSON.stringify(data));

// //   mark.value;
// // });

// // function readProduct() {
// //   container.innerHTML = "";
// //   let data = JSON.parse(localStorage.getItem("contact")) || [];
// //   data.forEach((el) => {});
// // }

// const mark = document.querySelector("#mark");
// const btn = document.querySelector("#btn");
// const container = document.querySelector(".container");

// btn.addEventListener("click", () => {
//   let obj = {
//     mark: mark.value,
//     id: Date.now(),
//   };
//   let data = JSON.parse(localStorage.getItem("contact")) || [];
//   data.push(obj);
//   localStorage.setItem("contact", JSON.stringify(data));

//   mark.value = "";
//   readProduct();
// });

// function readProduct() {
//   container.innerHTML = "";
//   let data = JSON.parse(localStorage.getItem("contact")) || [];
//   data.forEach((el) => {
//     let mark = document.createElement("h2");
//     let deleit = document.createElement("button");
//     let edit = document.createElement("button");
//     let div = document.createElement("div");

//     mark.textContent = el.mark;
//     deleit.textContent = "delete";
//     edit.textContent = "edit";
//     div.append(mark, deleit, edit);
//     container.append(div);

//     edit.addEventListener("click", () => {
//       editProduct(el.id);
//     });

//     deleit.addEventListener("click", () => {
//       deleteProduct(el.id);
//     });
//   });
// }

// function editProduct(id) {
//   let data = JSON.parse(localStorage.getItem("contact")) || [];
//   const el = data.find((item) => item.id === id);
//   mark.value = el.mark;
//   deleteProduct(el.id);
// }
// readProduct();

// function deleteProduct(id) {
//   let data = JSON.parse(localStorage.getItem("contact")) || [];
//   data = data.filter((el) => el.id !== id);
//   localStorage.setItem("contact", JSON.stringify(data));
//   readProduct();
// }
// readProduct();

// const mark = document.querySelector("#mark");
// const btn = document.querySelector("#btn");
// const container = document.querySelector(".container");

// btn.addEventListener("click", () => {
//   let obj = {
//     mark: mark.value,
//     id: Date.now(),
//   };
//   let data = JSON.parse(localStorage.getItem("contact")) || [];
//   data.push(obj);
//   localStorage.setItem("contact", JSON.stringify(data));

//   mark.value = "";
//   readProduct();
// });

// function readProduct() {
//   container.innerHTML = "";
//   let data = JSON.parse(localStorage.getItem("contact")) || [];
//   data.forEach((el) => {
//     let mark = document.createElement("h2");
//     let deleit = document.createElement("button");
//     let edit = document.createElement("button");
//     let div = document.createElement("div");

//     mark.textContent = el.mark;
//     deleit.textContent = "delete";
//     edit.textContent = "edit";
//     div.append(mark, deleit, edit);
//     container.append(div);

//     edit.addEventListener("click", () => {
//       editProduct(el.id);
//     });

//     deleit.addEventListener("click", () => {
//       deleteProduct(el.id);
//     });
//   });
// }

// function editProduct(id) {
//   let data = JSON.parse(localStorage.getItem("contact")) || [];
//   const el = data.find((el) => el.id === id);
//   mark.value = el.mark;
//   deleteProduct(el.id);
// }
// readProduct();

// function deleteProduct(id) {
//   let data = JSON.parse(localStorage.getItem("contact")) || [];
//   data = data.filter((el) => el.id !== id);
//   localStorage.setItem("contact", JSON.stringify(data));
//   readProduct();
// }
// readProduct();

// const name = document.querySelector("#name");
// const btn = document.querySelector("#btn");
// const container = document.querySelector(".container");

// btn.addEventListener("click", () => {
//   let obj = {
//     name: name.value,
//     id: Date.now(),
//   };
//   let data = JSON.parse(localStorage.getItem("contact")) || [];
//   data.push(obj);
//   localStorage.setItem("contact", JSON.stringify(data));

//   name.value = "";
//   readProduct();
// });

// function readProduct() {
//   container.innerHTML = "";
//   let data = JSON.parse(localStorage.getItem("contact")) || [];
//   data.forEach((el) => {
//     let name = document.createElement("h2");
//     let deleit = document.createElement("button");
//     let edit = document.createElement("button");
//     let div = document.createElement("div");

//     name.textContent = el.name;
//     deleit.textContent = "delete";
//     edit.textContent = "edit";
//     div.append(name, deleit, edit);
//     container.append(div);

//     edit.addEventListener("click", () => {
//       editProduct(el.id);
//     });

//     deleit.addEventListener("click", () => {
//       deleteProduct(el.id);
//     });
//   });
// }

// function editProduct(id) {
//   let data = JSON.parse(localStorage.getItem("contact")) || [];
//   const el = data.find((el) => el.id === id);
//   name.value = el.name;
//   deleteProduct(el.id);
// }
// readProduct();

// function deleteProduct(id) {
//   let data = JSON.parse(localStorage.getItem("contact")) || [];
//   data = data.filter((el) => el.id !== id);
//   localStorage.setItem("contact", JSON.stringify(data));
//   readProduct();
// }
// readProduct();

// const name = document.querySelector("#name");
// const btn = document.querySelector("#btn");
// const container = document.querySelector(".container");

// btn.addEventListener("click", () => {
//   let obj = {
//     name: name.value,
//     id: Date.now(),
//   };
//   let data = JSON.parse(localStorage.getItem("contact")) || [];
//   data.push(obj);
//   localStorage.setItem("contact", JSON.stringify(data));
//   name.value = "";
//   readProduct();
// });

// function readProduct() {
//   container.innerHTML = "";
//   let data = JSON.parse(localStorage.getItem("contact")) || [];
//   data.forEach((el) => {
//     let name = document.createElement("h2");
//     let deleit = document.createElement("button");
//     let edit = document.createElement("button");
//     let div = document.createElement("div");

//     name.textContent = el.name;
//     deleit.textContent = "delete";
//     edit.textContent = "edit";
//     div.append(name, deleit, edit);
//     container.append(div);

//     edit.addEventListener("click", () => {
//       editProduct(el.id);
//     });

//     deleit.addEventListener("click", () => {
//       deleteProduct(el.id);
//     });
//   });
// }

// function editProduct(id) {
//   let data = JSON.parse(localStorage.getItem("contact")) || [];
//   const el = data.find((el) => el.id === id);
//   name.value = el.name;
//   deleteProduct(el.id);
// }

// function deleteProduct(id) {
//   let data = JSON.parse(localStorage.getItem("contact")) || [];
//   data = data.filter((el) => el.id !== id);
//   localStorage.setItem("contact", JSON.stringify(data));
//   readProduct();
// }
// readProduct();

// const name = document.querySelector("#name");
// const btn = document.querySelector("#btn");
// const container = document.querySelector(".container");

// btn.addEventListener("click", () => {
//   let obj = {
//     name: name.value,
//     id: Date.now(),
//   };
//   let data = JSON.parse(localStorage.getItem("contact")) || [];
//   data.push(obj);
//   localStorage.setItem("contact", JSON.stringify(data));

//   name.value = "";
//   readProduct();
// });

// function readProduct() {
//   container.innerHTML = "";
//   let data = JSON.parse(localStorage.getItem("contact")) || [];
//   data.forEach((el) => {
//     let name = document.createElement("h2");
//     let deleit = document.createElement("button");
//     let edit = document.createElement("button");
//     let div = document.createElement("div");

//     name.textContent = el.name;
//     deleit.textContent = "delete";
//     edit.textContent = "edit";
//     div.append(name, deleit, edit);
//     container.append(div);

//     edit.addEventListener("click", () => {
//       editProduct(el.id);
//     });

//     deleit.addEventListener("click", () => {
//       deleteProduct(el.id);
//     });
//   });
// }

// function editProduct(id) {
//   let data = JSON.parse(localStorage.getItem("contact")) || [];
//   const el = data.find((el) => el.id === id);
//   name.value = el.name;
//   deleteProduct(el.id);
// }
// readProduct();

// function deleteProduct(id) {
//   let data = JSON.parse(localStorage.getItem("contact")) || [];
//   data = data.filter((el) => el.id !== id);
//   localStorage.setItem("contact", JSON.stringify(data));
//   readProduct();
// }
// readProduct();

const name = document.querySelector("#name");
const btn = document.querySelector("#btn");
const container = document.querySelector(".container");

btn.addEventListener("click", () => {
  let obj = {
    name: name.value,
    id: Date.now(),
  };
  let data = JSON.parse(localStorage.getItem("contact")) || [];
  data.push(obj);
  localStorage.setItem("contact", JSON.stringify(data));

  name.value = "";
  readProduct();
});

function readProduct() {
  container.innerHTML = "";
  let data = JSON.parse(localStorage.getItem("contact")) || [];
  data.forEach((el) => {
    let name = document.createElement("h2");
    let deleit = document.createElement("button");
    let edit = document.createElement("button");
    let div = document.createElement("div");

    name.textContent = el.name;
    deleit.textContent = "delete";
    edit.textContent = "edit";
    div.append(name, deleit, edit);
    container.append(div);

    edit.addEventListener("click", () => {
      editProduct(el.id);
    });

    deleit.addEventListener("click", () => {
      deleteProduct(el.id);
    });
  });
}

function editProduct(id) {
  let data = JSON.parse(localStorage.getItem("contact")) || [];
  const el = data.find((el) => el.id === id);
  name.value = el.name;
  deleteProduct(el.id);
}
readProduct();

function deleteProduct(id) {
  let data = JSON.parse(localStorage.getItem("contact")) || [];
  data = data.filter((el) => el.id !== id);
  localStorage.setItem("contact", JSON.stringify(data));
  readProduct();
}
readProduct();
