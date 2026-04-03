import React from 'react';

import { Section, SectionText, SectionTitle } from '../../styles/GlobalComponents';
import Button from '../../styles/GlobalComponents/Button';
import { LeftSection, Photo, BottomSection } from './IntroductionStyles';

const Introduction = () => {
  const hhResumeUrl = 'https://rostov.hh.ru/resume/8a1cb7b6ff0d3f7d210039ed1f7273336a5264';
  return (
  <>
    <Section row nopadding>
      <LeftSection>
        <SectionTitle main center>
          Welcome To <br />
          My Personal Portfolio
        </SectionTitle>
        <SectionText>
        Hi, my name is Roman. I am a frontend developer, and this is an interactive resume of my skills and experience
        </SectionText>
        <BottomSection>
        <Photo src='/images/myphoto.jpg' />
        <a href={hhResumeUrl} target="_blank" rel="noopener noreferrer">
            <Button form={true}>Learn More on hh.ru</Button>
        </a>
          </BottomSection>
      </LeftSection>
    </Section>
  </>
)
}

export default Introduction;