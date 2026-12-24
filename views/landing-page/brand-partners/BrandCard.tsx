import { Box, styled } from '@mui/material';
import React from 'react';
const StyledBrandCardComponent=styled(Box)(({theme})=>({
   width:200,
   height:120,
   marginRight:20,
   display:"flex",
   alignItems:"center",
   justifyContent:"center",
}))


interface BrandCardComponentProps {
  data:any
}

const BrandCardView = ({data}:BrandCardComponentProps) => {
  return (
    <StyledBrandCardComponent>
        <img alt={data?.name} width="100%" src={data?.imgUrl}/>
    </StyledBrandCardComponent>
  )
}

export default BrandCardView
