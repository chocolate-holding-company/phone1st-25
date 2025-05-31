//Single items --- .flexbox-one children

//const resultItems = document.querySelectorAll(".flexbox-one div");
const resultItem1 = document.querySelector(".flexbox-one .box-1");
const resultItem2 = document.querySelector(".flexbox-one .box-2");
const resultItem3 = document.querySelector(".flexbox-one .box-3");
const resultItem4 = document.querySelector(".flexbox-one .box-4");
const formSingleItem = document.querySelector(".children-items");

//children
  const children = document.querySelectorAll(".flexbox-one div");
  const childrenForm = document.querySelector(".all-items")

  childrenForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const Answer2 = childrenForm.five.value;
  const Answer2a = childrenForm.fiveText.value;
  const singleInput = document.querySelector(".single-input");

  children.forEach((div) => {
    singleInput.innerHTML = "";
    switch (Answer2) {
      case "ZZ":
        div.style.flexGrow = "";
        div.style.flexBasis = Answer2a;
        singleInput.innerHTML = "flex-basis: " + Answer2a + ";";

        break;
      case "YY":
        div.style.flexBasis = "";
        div.style.flexGrow = "1";
        singleInput.innerHTML = "flex-grow: 1;";
        break;
      default:
        alert("Something went wrong");
    }
  });
  });

//Single items
formSingleItem.addEventListener("submit", (e) => {
  e.preventDefault();

  //const Answer3 = formItem.item1.value;
  console.log(resultItem1)
  
  const Answer3a = document.getElementById("grow").value;
  const Answer3b = formSingleItem.item1Text.value;
  const Answer3c = document.getElementById("shrink").value;
  const Answer3d = document.getElementById("order").value;
  const Answer3e = document.getElementById("self").value;

  const Answer4a = formSingleItem.item2Text.value;
  const Answer4b = document.getElementById("grow2").value;
  const Answer4c = document.getElementById("shrink2").value;
  const Answer4d = document.getElementById("order2").value;
  const Answer4e = document.getElementById("self2").value;

  const Answer5a = formSingleItem.item3Text.value;
  const Answer5b = document.getElementById("grow3").value;
  const Answer5c = document.getElementById("shrink3").value;
  const Answer5d = document.getElementById("order3").value;
  const Answer5e = document.getElementById("self3").value;

  const Answer6a = formSingleItem.item4Text.value;
  const Answer6b = document.getElementById("grow4").value;
  const Answer6c = document.getElementById("shrink4").value;
  const Answer6d = document.getElementById("order4").value;
  const Answer6e = document.getElementById("self4").value;

  const singleItem1 = document.querySelector(".item-1-input");
  const singleItem2 = document.querySelector(".item-2-input");
  const singleItem3 = document.querySelector(".item-3-input");
  const singleItem4 = document.querySelector(".item-4-input");

  const resetFields = () => {
    resultItem1.style.flexGrow = "";
    resultItem1.style.flexBasis = "";
    resultItem1.style.flexShrink = "";
    resultItem1.style.order = "";
    resultItem1.style.self = "";
    singleItem1.innerHTML = "";

    resultItem2.style.flexGrow = "";
    resultItem2.style.flexBasis = "";
    resultItem2.style.flexShrink = "";
    resultItem2.style.order = "";
    resultItem2.style.self = "";
    singleItem2.innerHTML = "";

    resultItem3.style.flexGrow = "";
    resultItem3.style.flexBasis = "";
    resultItem3.style.flexShrink = "";
    resultItem3.style.order = "";
    resultItem3.style.self = "";
    singleItem3.innerHTML = "";

    resultItem4.style.flexGrow = "";
    resultItem4.style.flexBasis = "";
    resultItem4.style.flexShrink = "";
    resultItem4.style.order = "";
    resultItem4.style.self = "";
    singleItem4.innerHTML = "";
  };

  resetFields();

  const itemOne = document.querySelectorAll(
    '.item-one input[type="checkbox"]:checked'
  );
console.log(itemOne)
  itemOne.forEach((item) => {
    switch (item.value) {
      
      case "H":
        resultItem1.style.flexGrow = Answer3a;
        singleItem1.innerHTML += "flex-grow: " + Answer3a + ";" + `<br>`;
        break;
        case "I":
        resultItem1.style.flexBasis = Answer3b;
        singleItem1.innerHTML = "flex-basis: " + Answer3b + ";" + `<br>`;
        break;
      case "J":
        resultItem1.style.flexShrink = Answer3c;
        singleItem1.innerHTML += "flex-shrink: " + Answer3c + ";" + `<br>`;
        break;
      case "K":
        resultItem1.style.order = Answer3d;
        singleItem1.innerHTML += "order: " + Answer3d + ";" + `<br>`;
        break;
      case "L":
        resultItem1.style.alignSelf = Answer3e;
        singleItem1.innerHTML += "align-self: " + Answer3e + ";";
        break;
      default:
        alert("Something went wrong with 1");
    }
  });

  const itemTwo = document.querySelectorAll(
    '.item-two input[type="checkbox"]:checked'
  );

  itemTwo.forEach((item1) => {
    switch (item1.value) {
      case "HH":
        resultItem2.style.flexGrow = Answer4a;
        singleItem2.innerHTML += "flex-grow: " + Answer4a + ";" + `<br>`;
        break;
        case "II":
        resultItem2.style.flexBasis = Answer4b;
        singleItem2.innerHTML = "flex-basis: " + Answer4b + ";" + `<br>`;
        break;
      case "JJ":
        resultItem2.style.flexShrink = Answer4c;
        singleItem2.innerHTML += "flex-shrink: " + Answer4c + ";" + `<br>`;
        break;
      case "KK":
        resultItem2.style.order = Answer4d;
        singleItem2.innerHTML += "order: " + Answer4d + ";" + `<br>`;
        break;
      case "LL":
        resultItem2.style.alignSelf = Answer4e;
        singleItem2.innerHTML += "align-self: " + Answer4e + ";";
        break;
      default:
        alert("Something went wrong with 2");
    }
  });

  const itemThree = document.querySelectorAll(
    '.item-three input[type="checkbox"]:checked'
  );

  itemThree.forEach((item2) => {
    switch (item2.value) {
      case "HHH":
        resultItem3.style.flexGrow = Answer5a;
        singleItem3.innerHTML += "flex-grow: " + Answer5a + ";" + `<br>`;
        break;
        case "III":
        resultItem3.style.flexBasis = Answer5b;
        singleItem3.innerHTML = "flex-basis: " + Answer5b + ";" + `<br>`;
        break;
      case "JJJ":
        resultItem3.style.flexShrink = Answer5c;
        singleItem3.innerHTML += "flex-shrink: " + Answer5c + ";" + `<br>`;
        break;
      case "KKK":
        resultItem3.style.order = Answer5d;
        singleItem3.innerHTML += "order: " + Answer5d + ";" + `<br>`;
        break;
      case "LLL":
        resultItem3.style.alignSelf = Answer5e;
        singleItem3.innerHTML += "align-self: " + Answer5e + ";";
        break;
      default:
        alert("Something went wrong with 3");
    }
  });

  const itemFour = document.querySelectorAll(
    '.item-four input[type="checkbox"]:checked'
  );

  itemFour.forEach((item3) => {
    switch (item3.value) {
      case "HHHH":
        resultItem4.style.flexGrow = Answer6a;
        singleItem4.innerHTML += "flex-grow: " + Answer6a + ";" + `<br>`;
        break;
        case "IIII":
        resultItem4.style.flexBasis = Answer6b;
        singleItem4.innerHTML = "flex-basis: " + Answer6b + ";" + `<br>`;
        break;
      case "JJJJ":
        resultItem4.style.flexShrink = Answer6c;
        singleItem4.innerHTML += "flex-shrink: " + Answer6c + ";" + `<br>`;
        break;
      case "KKKK":
        resultItem4.style.order = Answer6d;
        singleItem4.innerHTML += "order: " + Answer6d + ";" + `<br>`;
        break;
      case "LLLL":
        resultItem4.style.alignSelf = Answer6e;
        singleItem4.innerHTML += "align-self: " + Answer6e + ";";
        break;
      default:
        alert("Something went wrong with 4");
    }
  });
});
