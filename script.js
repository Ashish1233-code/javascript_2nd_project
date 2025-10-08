let img=document.querySelector('.img')
let button=document.querySelector(".button")

img.addEventListener('mouseover',()=>{
    img.src='https://media.istockphoto.com/id/1454217037/photo/statue-of-liberty-and-new-york-city-skyline-with-manhattan-financial-district-world-trade.jpg?s=612x612&w=0&k=20&c=6V54_qVlDfo59GLEdY2W8DOjLbbHTJ9y4AnJ58a3cis='
    button.innerText='New York'
})

img.addEventListener('mouseleave',()=>{
    img.src='https://media.istockphoto.com/id/547499548/photo/big-ben-and-westminster-bridge-at-sunset.jpg?s=612x612&w=0&k=20&c=WJzKHtaSBuSo6tknT8rYl4Hd0OIBjPlXDgMd6LB4fio='
    button.innerText="London"
})
