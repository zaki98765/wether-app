
const checkwether=async()=>{
    const city=imp1.value
    const url = `http://api.weatherapi.com/v1/current.json?key= /*api-key*/ &q=${city}`;
    const response=await fetch(url)
    const data=await response.json()
    console.log(data)
    wtext.textContent=data.current.condition.text
    wicon.src=data.current.condition.icon
}