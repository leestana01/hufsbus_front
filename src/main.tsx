import ReactDOM from 'react-dom/client';
import { Reset } from 'styled-reset';
import { RouterProvider } from 'react-router-dom';
import routes from './routes';
import GlobalStyle from './globalStyle';
import { ThemeProvider } from 'styled-components';
import theme from './constants/theme';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <ThemeProvider theme={theme}>
    <Reset />
    <GlobalStyle />
    <RouterProvider router={routes} />
  </ThemeProvider>
);