const submitBtn = document.getElementById("submitBtn");
const nameError = document.getElementById("nameError");
submitBtn.addEventListener("click", (e) => {
  e.preventDefault();

  if (validName()) {
    alert("Form Submitted Successfully");
  }
});

function validName() {
  let name = document.getElementById("name").value;

  if (name.length == 0) {
    nameError.innerHTML = "Name is Required";
    return false;
  }

  return true;
}
