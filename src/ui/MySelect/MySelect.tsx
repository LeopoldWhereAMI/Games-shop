import type { Dispatch } from 'react';

type MySelectProps = {
  value: string;
  setValue: Dispatch<React.SetStateAction<string>>;
};

export const MySelect = ({ value, setValue }: MySelectProps) => {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setValue(e.target.value);
  };

  return (
    <div>
      <label htmlFor="genre-select" className="sr-only">
        Выберите жанр
      </label>
      <select
        id="genre-select"
        value={value}
        onChange={handleChange}
        className="cursor-pointer rounded-md bg-amber-300 p-0.5 text-black hover:bg-amber-400"
      >
        <option value={''} disabled hidden>
          Выберите жанр
        </option>
        <option value="" className="bg-amber-200">
          Все жанры
        </option>
        <option value="RPG" className="bg-amber-200">
          RPG
        </option>
        <option value="Action" className="bg-amber-200">
          Action
        </option>
        <option value="Shooter" className="bg-amber-200">
          Shooter
        </option>
      </select>
    </div>
  );
};
