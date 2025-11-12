import './ChoosePage.scss';
import Card from '../components/Card';
import ImageRenderer from '../components/ImageRenderer';

function ChoosePage() {
  return (
    <div className="container">
      <h2>Страница выбора пиццы</h2>
      <div className="choose__content">
        <Card />
        <Card />
        <Card />
        <Card />
      </div>

      <ImageRenderer
        fill={true}
        // thumb={
        //   'https://i.pinimg.com/236x/ab/22/b2/ab22b27ab8d6f9efc765feb700c3d6a2.jpg'
        // }
        url={
          'https://i.pinimg.com/474x/ab/22/b2/ab22b27ab8d6f9efc765feb700c3d6a2.jpg?nii=t'
        }
      />
    </div>
  );
}

export default ChoosePage;
