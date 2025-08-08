import React from "react-native";
import {
  Container,
  Header,
  Icon,
  PhotoUser,
  User,
  UserGretting,
  UserInfo,
  UserName,
  UserWrapper,
} from "./dashboardStyles";
import { HighlightCard } from "../../components/HighlightCard/HighlightCard";

export function DashBoard() {
  return (
    <Container>
      <Header>
        <UserWrapper>
          <UserInfo>
            <PhotoUser
              source={{
                uri: "https://avatars.githubusercontent.com/u/55006512?v=4",
              }}
            />
            <User>
              <UserGretting>Olá,</UserGretting>
              <UserName>Johnny</UserName>
            </User>
          </UserInfo>

          <Icon name="power" />
        </UserWrapper>
      </Header>
      <HighlightCard />
    </Container>
  );
}
