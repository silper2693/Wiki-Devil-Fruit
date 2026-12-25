const grid = document.querySelector(".grid");
const cards = [...grid.querySelectorAll(".the")];
const chon = ten => document.querySelector(`input[name="${ten}"]:checked`).value;
const lay = {
  trai: the => the.querySelector("h2").textContent,
  nguoi: the => the.querySelector(".thong-so span").textContent
};

function capNhat() {
  const he = chon("he"), xep = chon("xep");
  const ds = [...cards];
  if (xep) ds.sort((a, b) => lay[xep](a).localeCompare(lay[xep](b)));
  ds.forEach(the => {
    const loai = the.querySelectorAll(".thong-so span")[1].textContent;
    the.hidden = !loai.includes(he);
    grid.append(the);
  });
  document.querySelector("#trong").hidden = ds.some(the => !the.hidden);
}

document.querySelector(".loc").addEventListener("change", capNhat);
