import React from "react-native";
import {
  Container,
  Title,
  Header,
  Icon,
  Footer,
  Amount,
  LastTransaction,
} from "./HighlightCardStyles";
export function HighlightCard() {
  return (
    <Container>
      <Header>
        <Title>Entrada</Title>
        <Icon name="arrow-up-circle" />
        <Footer>
          <Amount>R$ 17.400,00</Amount>
          <LastTransaction>Última transação: Hoje</LastTransaction>
        </Footer>
      </Header>
    </Container>
  );
}
