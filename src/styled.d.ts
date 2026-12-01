import 'styled-components';

declare module 'styled-components' {
  export interface DefaultTheme {
    background: string;
    color: string;
    // CurrencyListStyled читает bgColor, но ни одна тема его не задаёт
    bgColor?: string;
  }
}
