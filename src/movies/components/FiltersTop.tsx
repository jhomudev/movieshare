import { Button, ButtonGroup } from "@heroui/button";
import { Select, SelectItem } from "@heroui/select";
import { FilterSelect } from "./FilterSelect";
import { IconLayoutBoardSplit, IconList } from "@tabler/icons-react";
import { useGenres, useTypes } from "../hooks";

export const FiltersTop = () => {
  const { types } = useTypes();
  const { genres } = useGenres();
  return (
    <div className="container mx-auto">
      <div className="w-full flex flex-wrap gap-5">
        <FilterSelect
          label="Género"
          labelPopover="Selecciona el género"
          onChange={() => {}}
          options={
            genres
              ?.filter((genre) => !!genre)
              .map((genre) => ({
                label: genre,
                value: genre,
              })) || []
          }
        />
        <FilterSelect
          label="Tipo"
          labelPopover="Selecciona el tipo"
          onChange={() => {}}
          options={
            types
              ?.filter((type) => !!type)
              .map((type) => ({
                label: type,
                value: type,
              })) || []
          }
        />
        <Button color="warning" className="w-full md:w-auto">
          Filtrar
        </Button>
      </div>
      <div className="info flex flex-wrap gap-2 items-center justify-between md:justify-end mt-5">
        <div className="md:mr-auto order-2 md:order-1">
          <p>Mostrando 10 películas</p>
        </div>
        <Select
          label="Ordenar por"
          className="max-w-[12rem] order-1 md:order-2"
          size="sm"
          onChange={() => {}}
          variant="underlined"
        >
          <SelectItem key="relevance">Relevancia</SelectItem>
          <SelectItem key="popularity">Popularidad</SelectItem>
          <SelectItem key="rating">Calificación</SelectItem>
          <SelectItem key="date">Fecha de lanzamiento</SelectItem>
        </Select>
        <ButtonGroup variant="ghost" size="sm">
          <Button isIconOnly>
            <IconList />
          </Button>
          <Button isIconOnly>
            <IconLayoutBoardSplit />
          </Button>
        </ButtonGroup>
      </div>
    </div>
  );
};
