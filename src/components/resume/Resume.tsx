import IconButton from "@mui/material/IconButton";
import { styled } from "@mui/material/styles";
import type { SxProps, Theme } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";
import { FaRegFilePdf } from "react-icons/fa6";

import ResumePDFFR from "../../assets/Lorris_Colini_Resume_FR.pdf";
import ResumePDFUK from "../../assets/Lorris_Colini_Resume_UK.pdf";
import { TextDecrypt } from "../content/TextDecrypt";

const styleLien: SxProps<Theme> = {
  position: "fixed",
  bottom: (theme) => theme.spacing(6),
  left: (theme) => theme.spacing(6),
  display: "flex",
  zIndex: 1000,
  backdropFilter: "blur(10px)",
  borderRadius: "1.25em",
  padding: "2px 5px",
};

const Icone = styled(FaRegFilePdf)({ marginRight: "10px", fontSize: "1.25rem" });

export const Resume = () => {
  const { i18n, t } = useTranslation("common");

  return (
    <IconButton
      href={i18n.language === "en" ? ResumePDFUK : ResumePDFFR}
      target="_blank"
      rel="noopener noreferrer"
      color="inherit"
      sx={styleLien}
    >
      <Icone />
      <Typography component="span">
        <TextDecrypt text={t("resume")} />
      </Typography>
    </IconButton>
  );
};
