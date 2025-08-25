import { useEffect, useState } from "react";
import reactlogo from "/src/assets/react.svg";
import "./App.css";
import { Product } from "./Components/Product";
import { NewArival } from "./Components/NewArival";
import Container from "./Components/Container";
import Flex from "./Components/Flex";
import pone from "/src/assets/Image (4).png";
import ptwo from "/src/assets/Image (5).png";
import pthree from "/src/assets/Image (6).png";
import pfour from "/src/assets/23_8e8d59a6-adad-4e65-b528-8ff2517e47bb_grande 1.png";
import "slick-carousel/slick/slick.css";
import Slider from "react-slick";
import { NextArrow } from "./Components/NextArrow";
import { PrevArrow } from "./Components/PrevArrow";
import { Shopby } from "./Components/Shopby";
import axios from "axios";

function App() {
  const [count, setCount] = useState(0);
  var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };
  {
    /* [[[[[[[[[[[[[[[[[[[[[[[]]]]]]]]]]]]]]]]]]]]]]] */
  }

  let [alldata, setAlldata] = useState([]);
  useEffect(() => {
    async function pdata() {
      let data = await axios.get("https://dummyjson.com/products");
      setAlldata(data.data.products);
    }
    pdata();
  });

  return (
    <>
      <Container>
        <Shopby />
        <NewArival />
        <div className="-mx-3">
          <Slider {...settings}>
          {alldata.map((item) => (
            <div>
              <Product
                oneImg={item.thumbnail}
                pBadge={item.category}
                price={`$ ${item.price}`}
                title={item.title}
              />
            </div>
          ))}
        </Slider>
        </div>
      </Container>
    </>
  );
}

export default App;
