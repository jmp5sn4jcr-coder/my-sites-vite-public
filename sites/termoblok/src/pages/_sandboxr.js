import './_sandbox.css';

import { quizStepsMapper } from '../../../../shared/js/utils/mappers';
import FieldGenerator from '../../../../shared/js/components/Quiz/FieldGenerator';
import FieldSetGeneratorTrans from '../../../../shared/js/components/Quiz/FieldSetGenerator-test-trans';

const fieldGenerator = new FieldGenerator();

const quizForm = new FieldSetGeneratorTrans(
  fieldGenerator,
  'quiz-container',
  'prev-btn',
  'next-btn',
  {
    handleDataSend: (data) => {
      console.log(data);
    }
  }
);

quizForm.loadSteps(
  'https://api.termoblok.ru/custom/uquiz-steps',
  'https://api.termoblok.ru/custom/uquiz-transitions',
  quizStepsMapper
);
