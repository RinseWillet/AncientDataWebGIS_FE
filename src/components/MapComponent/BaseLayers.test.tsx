import { cleanup, fireEvent, render } from '@testing-library/react';
import { MapContainer } from 'react-leaflet';
import { afterEach, describe, expect, it } from 'vitest';
import BaseLayers from './BaseLayers';

const renderControl = () => {
  const { container } = render(
    <MapContainer center={[51.5, 6]} zoom={10}>
      <BaseLayers />
    </MapContainer>
  );
  const groups = Array.from(container.querySelectorAll('.leaflet-control-layers-group'))
    .map((group) =>
      Array.from(group.querySelectorAll<HTMLInputElement>('input.leaflet-control-layers-selector'))
    )
    .filter((inputs) => inputs.length > 1);
  return { groups };
};

const checkedStates = (inputs: HTMLInputElement[]) =>
  inputs.slice(0, 2).map((input) => input.checked);

describe('BaseLayers grouped layer control', () => {
  afterEach(cleanup);

  it('unselects a layer when it is clicked a second time', () => {
    const [group] = renderControl().groups;

    fireEvent.click(group[0]);
    expect(group[0].checked).toBe(true);

    fireEvent.click(group[0]);
    expect(group.every((input) => !input.checked)).toBe(true);
  });

  it('keeps at most one layer per group, in both directions', () => {
    const [group] = renderControl().groups;

    fireEvent.click(group[0]);
    fireEvent.click(group[1]);
    expect(checkedStates(group)).toEqual([false, true]);

    fireEvent.click(group[0]);
    expect(checkedStates(group)).toEqual([true, false]);
  });

  it('leaves the other groups alone', () => {
    const [first, second] = renderControl().groups;

    fireEvent.click(first[0]);
    fireEvent.click(second[0]);

    expect([first[0].checked, second[0].checked]).toEqual([true, true]);
  });
});
