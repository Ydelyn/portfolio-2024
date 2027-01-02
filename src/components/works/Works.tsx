import Container from "@mui/material/Container";
import { useTranslation } from "react-i18next";

import It from "../../assets/recentprojects/it.png";
import Ll from "../../assets/recentprojects/ll.png";
import Pb from "../../assets/recentprojects/pb.png";
import Pfo from "../../assets/recentprojects/pfo.png";
import { TextDecrypt } from "../content/TextDecrypt";

import "./Works.css";

// `description` désigne la clé de traduction `works.<description>`.
const PROJETS = [
  {
    title: "Point Fibre Optique",
    description: "pfo",
    image: Pfo,
    url: "https://pointfibreoptique.com",
  },
  {
    title: "Performances Business",
    description: "pb",
    image: Pb,
    url: "https://performancesbusiness.com",
  },
  {
    title: "Locations Luberon",
    description: "ll",
    image: Ll,
    url: "https://locations-luberon.fr",
  },
  {
    title: "Imagine Toi",
    description: "it",
    image: It,
    url: "https://imaginetoi.be",
  },
] as const;

export const Works = () => {
  const { t } = useTranslation("common");

  return (
    <section id="works">
      <h2 className="works_title">
        <TextDecrypt text={t("works.title")} />
      </h2>
      <Container component="main" maxWidth="md" sx={{ margin: "auto", marginTop: "3em" }}>
        {PROJETS.map(({ title, description, image, url }) => (
          <a
            className="project"
            key={description}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="__img_wrapper">
              <img src={image} alt={t("project_image.alt", { title })} />
            </div>
            <div className="__content_wrapper">
              <h3 className="title">
                <TextDecrypt text={title} />
              </h3>
              <p className="description">{t(`works.${description}` as const)}</p>
            </div>
          </a>
        ))}
      </Container>
    </section>
  );
};
