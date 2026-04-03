import React from 'react';
import { AiFillGithub, AiFillOpenAI, AiOutlineMail } from 'react-icons/ai';

import { SocialIcons } from '../Header/HeaderStyles';
import { FooterWrapper, LinkColumn, LinkItem, LinkList, LinkTitle, SocialContainer, SocialIconsContainer } from './FooterStyles';

const Footer = () => {
  return (
    <FooterWrapper>
      <LinkList>
        <LinkColumn>
          <LinkTitle>Call</LinkTitle>
          <LinkItem href="tel:+79875674194">8-987-567-41-94</LinkItem>
        </LinkColumn>
        <LinkColumn>
          <LinkTitle>Email</LinkTitle>
          <LinkItem href="mailto:romanpolovnickov@yandex.ru">
          romanpolovnickov@yandex.ru
          </LinkItem>
        </LinkColumn>
      </LinkList>
      <SocialIconsContainer>
        <SocialContainer>
          <SocialIcons href="https://github.com/polovnikovra">
            <AiFillGithub size="3rem" />
          </SocialIcons>
          <SocialIcons href="https://www.codewars.com/users/Roman_Roman123">
            <AiFillOpenAI size="3rem" />
          </SocialIcons>
          <SocialIcons href="https://t.me/PolovnikovR">
            <AiOutlineMail size="3rem"/>
          </SocialIcons>
        </SocialContainer>
      </SocialIconsContainer>
    </FooterWrapper>
  );
};

export default Footer;
