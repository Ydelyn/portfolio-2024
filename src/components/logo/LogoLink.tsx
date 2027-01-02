import Link from "@mui/material/Link";
import { styled } from "@mui/material/styles";
import Tooltip from "@mui/material/Tooltip";
import Zoom from "@mui/material/Zoom";

import Resume from "../../settings/resume.json";
import { Logo } from "./Logo";

const Lien = styled(Link)(({ theme }) => ({
  position: "fixed",
  width: "50px",
  height: "50px",
  top: theme.spacing(6),
  left: theme.spacing(6),
  boxShadow: theme.shadows[6],
  borderRadius: "50%",
  zIndex: 1000,
  backdropFilter: "blur(10px)",
}));

export const LogoLink = () => (
  <Tooltip title={Resume.basics.name} placement="right" slots={{ transition: Zoom }}>
    <Lien variant="h6" href={Resume.basics.url} underline="none" color="inherit" noWrap>
      <Logo />
    </Lien>
  </Tooltip>
);
