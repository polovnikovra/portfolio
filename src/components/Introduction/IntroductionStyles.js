import styled from 'styled-components';

export const LeftSection = styled.div`
  width: 100%;
  @media ${(props) => props.theme.breakpoints.sm} {
    width: 80%;
    display: flex;
    flex-direction: column;
    
    margin: 0 auto;
  }
  @media ${(props) => props.theme.breakpoints.md} {
    width: 100%;
    display: flex;
    flex-direction: column;

    margin: 0 auto;
  }
`;

export const Photo = styled.img`
  width:120px;
  height: 120px;
  object-fit: cover;
  overflow: hidden;
  border-radius: 999px;
`

export const BottomSection = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
`