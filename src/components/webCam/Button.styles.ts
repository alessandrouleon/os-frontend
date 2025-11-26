import styled from 'styled-components'
import { COLORS } from '../../themes/colors'

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'success'

interface ButtonContainerProps {
  variant?: ButtonVariant
}

export const ButtonContainer = styled.button<ButtonContainerProps>`
  width: 100px;
  height: 40px;
  border-radius: 4px;
  border: 0;
  margin: 8px;


  background-color: ${COLORS.PRIMARY_500};

  color: ${COLORS.BACKGROUND_BASE};
`
