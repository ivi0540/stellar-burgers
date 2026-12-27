import { IngredientsCategoryUI } from '@ui';

import type { TIngredientsCategoryProps } from './type';

export const IngredientsCategory = ({
  title,
  titleRef,
  ingredients,
  ref,
}: TIngredientsCategoryProps): React.JSX.Element => (
  <IngredientsCategoryUI
    title={title}
    titleRef={titleRef}
    ingredients={ingredients}
    ref={ref}
  />
);
