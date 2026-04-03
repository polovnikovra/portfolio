import React from 'react';

import { BlogCard, CardInfo, ExternalLinks, GridContainer, HeaderThree, Hr, Tag, TagList, TitleContent, UtilityList, Img } from './ProjectsStyles';
import { Section, SectionDivider, SectionTitle } from '../../styles/GlobalComponents';
import { projects } from '../../constants/constants';

const Projects = () => (
  <Section nopadding id="projects">
    <SectionDivider />
    <SectionTitle main>Projects</SectionTitle>
    <GridContainer>
      {projects.map((item, index) => {
        return (
          <BlogCard key={index}>
          <Img src={item.image} />
            <TitleContent>
              <HeaderThree title>{item.title}</HeaderThree>
              <Hr />
            </TitleContent>
            <CardInfo className="card-info">{item.description}</CardInfo>
            <div>
              <TitleContent>Stack</TitleContent>
              <TagList>
                {item.tags.map((tag, idx) => {
                  return <Tag key={idx}>{tag}</Tag>;
                })}
              </TagList>
            </div>
            <UtilityList>
              <ExternalLinks href={item.visit}>Source</ExternalLinks>
            </UtilityList>
          </BlogCard>
        );
      })}
    </GridContainer>
  </Section>
);

export default Projects;