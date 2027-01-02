import Container from "@mui/material/Container";
import { keyframes, styled } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";
import { BsChevronCompactDown } from "react-icons/bs";

import { FirstName, LastName, Pseudo } from "../../utils/getName";
import { TextDecrypt } from "./TextDecrypt";

const PETIT_ECRAN = "@media (max-width: 768px)";

const clignotement = keyframes`
  0%, 100% {
    color: transparent;
    transform: translateY(0);
  }
  50% {
    color: inherit;
    transform: translateY(20%);
  }
`;

const Chevron = styled(BsChevronCompactDown)({
  display: "inherit",
  margin: "-55px auto",
  fontSize: "5rem",
  transformOrigin: "0 100%",
  animation: `${clignotement} 3s infinite`,
  [PETIT_ECRAN]: { fontSize: "3rem", margin: "-35px auto" },
});

const SecondChevron = styled(Chevron)({
  fontSize: "4.5rem",
  animationDelay: "0.25s",
  [PETIT_ECRAN]: { fontSize: "2.8rem" },
});

export const Content = () => {
  const { t } = useTranslation("common");

  return (
    <Container component="main" maxWidth="md" sx={{ margin: "auto", textAlign: "center" }}>
      <div>
        <Typography variant="h5" component="h2">
          <TextDecrypt text={`${FirstName} (${Pseudo}) ${LastName}`} />
        </Typography>
        <Typography variant="h1" component="h1" sx={{ [PETIT_ECRAN]: { fontSize: "3rem" } }}>
          <TextDecrypt text={t("content.job1")} />
          <TextDecrypt text={t("content.job2")} />
        </Typography>
        <Chevron />
        <SecondChevron />
      </div>
    </Container>
  );
};
