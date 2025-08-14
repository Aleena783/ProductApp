import React, { useState } from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

import Button from '@mui/material/Button';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Add = () => {
  const [form,setForm]=useState({
    productTitle:"",
    productDescription:"",
    status:"",
    imageUrl:"",
  })
  const navigate=useNavigate();
  function handleSubmit(e){
    e.preventDefault()
    axios.post('http://localhost:5500/route/post',form)
    .then((res)=>{
      console.log('Added',res.data)
      alert('product added successfully')
      navigate('/')
      

    })

    .catch((err)=>{
    console.error(err);
    alert('failed to add product')
  })
  }
  return (
    <div style={{textAlign:"center",marginTop:"40px"}}>
        <h2>Add Product</h2> 
      <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{ '& > :not(style)': { m: 1, width: '40ch' } }}
      noValidate
      autoComplete="off"
    >
      <TextField id="outlined-basic" label=" productTitle" variant="outlined"  value={form.productTitle} onChange={(e) => setForm({ ...form, productTitle:e.target.value })}/><br />
      <TextField id="outlined-basic" label="productDescription" variant="outlined" value={form.productDescription} onChange={(e) => setForm({ ...form, productDescription:e.target.value })}/><br />
      <TextField id="outlined-basic" label=" status" variant="outlined"  value={form.status} onChange={(e) => setForm({ ...form, status:e.target.value })}/><br />
      <TextField id="outlined-basic" label="image Url" variant="outlined" value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl:e.target.value })} /><br /><br />
      <Button variant="contained" type="submit">Addproduct</Button>
    </Box>
    
      
      
      
    
    </div>
  )
}

export default Add


