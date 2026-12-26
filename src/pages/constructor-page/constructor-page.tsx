import { BurgerIngredients, BurgerConstructor } from '@components';
import {
  selectIngredients,
  selectIngredientsLoading,
  selectIngredientsError,
} from '@selectors';
import { getIngredients } from '@slices';
import { useEffect } from 'react';

import { useDispatch, useSelector } from '../../services/store';

import styles from './constructor-page.module.css';

export const ConstructorPage = (): React.JSX.Element => {
  const dispatch = useDispatch();
  const ingredients = useSelector(selectIngredients);
  const isLoading = useSelector(selectIngredientsLoading);
  const error = useSelector(selectIngredientsError);

  useEffect(() => {
    void dispatch(getIngredients());
  }, [dispatch]);

  if (isLoading) {
    return <p className="text text_type_main-medium">Загрузка...</p>;
  }

  if (error) {
    return <p className="text text_type_main-medium">Ошибка: {error}</p>;
  }

  if (!ingredients.length) {
    return <p className="text text_type_main-medium">Нет ингредиентов</p>;
  }

  return (
    <main className={styles.containerMain}>
      <h1 className={`${styles.title} text text_type_main-large mt-10 mb-5 pl-5`}>
        Соберите бургер
      </h1>
      <div className={`${styles.main} pl-5 pr-5`}>
        <BurgerIngredients />
        <BurgerConstructor />
      </div>
    </main>
  );
};
