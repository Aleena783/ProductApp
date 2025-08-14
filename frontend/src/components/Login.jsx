import React, { useState } from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const[form,setForm]=useState({
      name:"",
      password:"",
      email:"",
      phoneno:""
    })
    const navigate=useNavigate()
    function capValue(e){
      e.preventDefault();
      axios.post()
            .then((res) => {
        console.log('form submitted', form);
        alert(res.data.message);
        if (res.data.message === 'login successful') {
          navigate('/blog');
        }
      })
      .catch((err) => {
        console.error(err);
        alert("Invalid credentials or server error");
      });
  
    }
  return (
    <div style={{textAlign:"center",marginTop:"40px"}}>
      <h2>LOGIN</h2>
       <Box
      component="form"
      sx={{ '& > :not(style)': { m: 1, width: '40ch' } }}
      noValidate
      autoComplete="off"
    >
      <TextField id="outlined-basic" label="Name" variant="outlined"  /><br />
      <TextField id="outlined-basic" label="password" variant="outlined" /><br />
      <TextField id="outlined-basic" label="Email" variant="outlined" /><br />
      <TextField id="outlined-basic" label="Phoneno" variant="outlined" /><br /><br />
            
      <Button variant="contained" style={{textAlign:"center"}}>Login</Button>
      
    </Box>
    
    </div>
  )
}

export default Login
