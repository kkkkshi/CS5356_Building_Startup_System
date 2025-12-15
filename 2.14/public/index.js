const carouselSectionElement = document.getElementById("carousel-section");


// https://dog.ceo/api/breeds/image/random
// https://images.dog.ceo/breeds/shihtzu/n02086240_1687.jpg
//fetch('https://dog.ceo/api/breeds/image/random')
//  .then(response => {
//    console.log(response.status);
//    response.json().then(data => {
//        console.log(data.message);
//        console.log(data.status);
//    })
// });

const getProductsJson = () => {
  fetch('data/products.json')
    .then(response => {
      console.log(response.status);
      return response.json()
    })
    .then(data => {
      console.log(data);
    })
}


const asyncGetProductsJson = async() => {
  const response = await fetch('data/products.json')
  const data = await response.json()
  console.log(data)
  return data
}


asyncGetProductsJson()
  .then(data => {
    console.log("data from async function", data)
  })