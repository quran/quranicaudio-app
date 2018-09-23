import React from 'react';
import styled from 'styled-components/native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { backgroundColor } from '../../styles/variables';

const Container = styled.TouchableOpacity`
  background: ${backgroundColor};
  position: absolute;
  height: 50px;
  width: 100px;
  border-radius: 20px;
  bottom: 20px;
  left: 35%;
  z-index: 10;
  justify-content: center;
  align-items: center;
  shadow-color: #000;
  shadow-offset: {width: 0, height: 2};
  shadow-opacity: 0.37;
  shadow-radius: 5.49;
  elevation: 1;

`;


export default ({ onPress }) => (
  <Container onPress={onPress}>
    <FontAwesome name="filter" color="white" size={30} />
  </Container>
);
