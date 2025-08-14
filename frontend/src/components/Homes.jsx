import React, { useEffect, useState } from 'react'
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import axios from 'axios';

const Homes = () => {
    // const products=[
    //     {   
    //          productTitle:"SunScreen",
    //         productDescription:"Sunscreenis an American multinational brand primarily recognized for its oral hygiene products",
    //         status:"Availabe",
    //         imageUrl:"https://media6.ppl-media.com//tr:h-235,w-235,c-at_max,dpr-2,q-40/static/img/product/372527/dot-and-key-vitamin-c-e-super-bright-sunscreen-spf-50-for-even-toned-and-glowing-skin-no-white-cast-waterlight-i-uva-b-and-blue-light-protection-i-better-vitamin-d-absorption-80gm_01_display_1742468446_9005610e.jpg"},
    //     {
    //          productTitle:"Shampoo",
    //         productDescription:"Shampoo is an American multinational brand primarily recognized for its oral hygiene products",
    //         status:"Availabe",
    //         imageUrl:"https://lovebeautyandplanet.in/cdn/shop/files/arganshampoo400ml.jpg?v=1755065128&width=990"
    //     },
    //     { 
    //         productTitle:"Body Lotion",
    //         productDescription:"Body Lotion is an American multinational brand primarily recognized for its oral hygiene products",
    //         status:"Availabe",
    //         imageUrl:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMRLOpT6EwYpnZkyiCfCZZvZpCNXuYdgQ7dg&s"       
    //      }
    // ]
    const [products,setProducts]=useState([])
    useEffect(()=>{
        axios.get('http://localhost:5500/route/')
        .then((res)=>{
            setProducts(res.data)

            
        })
        .catch((err)=>{

        })
},[])
  return (
    <div style={{display:'flex',flexWrap:'wrap',gap:'50px',margin:40,marginLeft:"75px"}}>
        {products.map((product)=>(
        
     <Card sx={{ maxWidth: 390 }}>
      <CardMedia
      component='img'
        sx={{ height: 300 }}
        image={product.imageUrl}
        title={product.productTitle}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {product.productTitle}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {product.productDescription}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small">Share</Button>
        <Button size="small">Learn More</Button>
      </CardActions>
    </Card> 
        ))}
    </div>
  )
}

export default Homes
