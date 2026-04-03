import Link from 'next/link';
import React from 'react';
import { AiFillGithub, AiOutlineMail, AiFillOpenAI } from 'react-icons/ai';

import { Container, Div1, Div2, NavLink, SocialIcons } from './HeaderStyles';

const Header = () =>  (
  <Container>
    <Div1>
      <li>
        <Link href="#projects">
          <NavLink>Projects</NavLink>
        </Link>
      </li>
      <li>
        <Link href="#tech">
          <NavLink>Technologies</NavLink>
        </Link>
      </li>        
      <li>
        <Link href="#about">
          <NavLink>About</NavLink>
        </Link>
      </li>        
    </Div1>
      <Div2>
        <SocialIcons href="https://github.com/polovnikovra">
          <AiFillGithub size="3rem" />
        </SocialIcons>
        <SocialIcons href="https://www.codewars.com/users/Roman_Roman123">
          <AiFillOpenAI size="3rem" />
        </SocialIcons>
        <SocialIcons href="https://t.me/PolovnikovR">
          <AiOutlineMail size="3rem"/>
        </SocialIcons>
      </Div2>
    </Container>
);

export default Header;
