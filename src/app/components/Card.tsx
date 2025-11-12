import React, { useState } from 'react';
import './Card.scss';
import { Segmented, ConfigProvider } from 'antd';
import { SIZE_PIZZA_CONFIG } from '../shared/configs';
import ImageRenderer from './ImageRenderer';

const Card: React.FC = () => {
  const data = SIZE_PIZZA_CONFIG;

  return (
    <>
      <div className="card__item d-flex flex-column">
        <div className="card__content p-3">
          <div className="card__title h3">Пепперони</div>
          <ConfigProvider
            theme={{
              token: {
                fontFamily: 'Lobster',
              },
            }}
          >
            <Segmented<string>
              className="card__segmented"
              options={data}
              shape="round"
              onChange={(value) => {
                console.log(value); // string
              }}
            />
          </ConfigProvider>

          <div className="card__description mt-1">
            Острая салями пепперони и расплавленная моцарелла на томатной
            основе. Яркий и пикантный вкус.
          </div>
          {/* <div className="card__ingredients mt-1">
            Пышное тесто, томатный соус, сыр моцарелла, острая салями Пепперони,
            иногда лук или болгарский перец.
          </div> */}
        </div>
        <div className="card__image">
          <ImageRenderer
            // width={100}
            // height={100}
            // fill={true}
            thumb={
              'https://i.pinimg.com/236x/ab/22/b2/ab22b27ab8d6f9efc765feb700c3d6a2.jpg'
            }
            url={
              'https://static.tildacdn.com/tild3166-3432-4962-b863-313363613430/photo.jpg'
            }
          />
        </div>
      </div>
    </>
  );
};

export default Card;
