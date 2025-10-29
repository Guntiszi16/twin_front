import React from 'react';
import {render, waitFor} from '@testing-library/react-native';
import {Row} from '.';
import {Text} from 'react-native';

// Mocking the styles
jest.mock('./styleSheet', () => ({
  container: {flexDirection: 'column'},
  subView: {padding: 10},
}));

describe('Row', () => {
  const renderChild = (child: any) => <Text>{child.label}</Text>;

  const baseComponent = {
    id: 'row1',
    backgroundColor: 'blue',
    justifyContent: 'right',
    children_flex: [1, 2],
    children: [
      {id: 'child1', label: 'Child 1'},
      {id: 'child2', label: 'Child 2'},
    ],
    ui_args: {
      mobile: {padding: 20},
    },
  };

  test('renders correctly with children', () => {
    const {getByText} = render(
      <Row component={baseComponent} render={renderChild} />,
    );

    expect(getByText('Child 1')).toBeTruthy();
    expect(getByText('Child 2')).toBeTruthy();
  });

  test('applies background color from props', () => {
    const {getByText} = render(
      <Row component={baseComponent} render={renderChild} />,
    );

    waitFor(() => {
      const rowView = getByText('Child 1').parent.parent; // Navigate to parent View
      expect(rowView.props.style.backgroundColor).toBe('blue');
    });
  });

  test('calculates flex widths correctly', () => {
    const {getByText} = render(
      <Row component={baseComponent} render={renderChild} />,
    );

    const child1 = getByText('Child 1').parent; // Get the parent View of Child 1
    const child2 = getByText('Child 2').parent; // Get the parent View of Child 2

    waitFor(() => {
      // Child 1 should take 33.33% and Child 2 should take 66.67% of the width
      expect(child1.props.style.width).toBe('33.33333333333333%');
      expect(child2.props.style.width).toBe('66.66666666666666%');
    });
  });

  test('handles empty children_flex array gracefully', () => {
    const emptyFlexComponent = {
      ...baseComponent,
      children_flex: [],
    };

    const {getByText} = render(
      <Row component={emptyFlexComponent} render={renderChild} />,
    );

    const child1 = getByText('Child 1').parent;
    const child2 = getByText('Child 2').parent;

    waitFor(() => {
      // Since totalFlex is 0, both children should take 100% width
      expect(child1.props.style.width).toBe('100%');
      expect(child2.props.style.width).toBe('100%');
    });
  });

  test('maps justifyContent correctly', () => {
    const justifyContentComponent = {
      ...baseComponent,
      justifyContent: 'left',
    };

    const {getByText} = render(
      <Row component={justifyContentComponent} render={renderChild} />,
    );

    waitFor(() => {
      const rowView = getByText('Child 1').parent.parent;
      expect(rowView.props.style.justifyContent).toBe('flex-start');
    });
  });
});
