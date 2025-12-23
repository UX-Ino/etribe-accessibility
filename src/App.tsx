import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AccessibilityProvider } from './contexts/AccessibilityContext';
import { LandingPage } from './pages/LandingPage';
import { GuideLayout } from './guide/GuideLayout';
import {
  GettingStarted,
  AccordionGuide,
  AlertGuide,
  AvatarGuide,
  BadgeGuide,
  ButtonGuide,
  CardGuide,
  CheckboxGuide,
  ChipGuide,
  DatePickerGuide,
  DialogGuide,
  InputGuide,
  ModalGuide,
  ProgressGuide,
  RadioGuide,
  SelectGuide,
  SnackbarGuide,
  SwitchGuide,
  SwiperGuide,
  TableGuide,
  TabsGuide,
  TooltipGuide,
} from './guide/pages';

function App() {
  return (
    <AccessibilityProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/guide" element={<GuideLayout />}>
            <Route index element={<GettingStarted />} />
            <Route path="accordion" element={<AccordionGuide />} />
            <Route path="alert" element={<AlertGuide />} />
            <Route path="avatar" element={<AvatarGuide />} />
            <Route path="badge" element={<BadgeGuide />} />
            <Route path="button" element={<ButtonGuide />} />
            <Route path="card" element={<CardGuide />} />
            <Route path="checkbox" element={<CheckboxGuide />} />
            <Route path="chip" element={<ChipGuide />} />
            <Route path="datepicker" element={<DatePickerGuide />} />
            <Route path="dialog" element={<DialogGuide />} />
            <Route path="input" element={<InputGuide />} />
            <Route path="modal" element={<ModalGuide />} />
            <Route path="progress" element={<ProgressGuide />} />
            <Route path="radio" element={<RadioGuide />} />
            <Route path="select" element={<SelectGuide />} />
            <Route path="snackbar" element={<SnackbarGuide />} />
            <Route path="switch" element={<SwitchGuide />} />
            <Route path="swiper" element={<SwiperGuide />} />
            <Route path="table" element={<TableGuide />} />
            <Route path="tabs" element={<TabsGuide />} />
            <Route path="tooltip" element={<TooltipGuide />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AccessibilityProvider>
  );
}

export default App;

