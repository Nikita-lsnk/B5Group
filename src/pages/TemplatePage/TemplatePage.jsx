import { observer } from "mobx-react-lite";
import Container from "../../components/container/Container";
import { useEffect, useState } from "react";
import axios from "axios";
import { BaseURL } from "../../utils/BaseURL";
import { useSearchParams } from "react-router-dom";
import { usePersistentStore } from "../../store/RootStore";
import styled from "styled-components";
import AdvantListItem from "../../components/productItems/AdvantListItem";


export const TemplatePage = observer(() => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [isLoading, setIsLoading] = useState(true);
    const [pageData, setPageData] = useState([]);
    const id = searchParams.get("id")
    const { SiteStore } = usePersistentStore();

    function SortPageData(data){
        if(data.id != id){
            alert("Получена не верная страница");
            return true;
        }

        let page_data;
        data.current_content.sort((a, b) => a.block_position - b.block_position);
        data.current_content.map((e)=> {
            if(!page_data){
                page_data = [{
                    title: e.title,
                    sub_title: e.sub_title,
                    main_img: e.main_img ? `${BaseURL + e.main_img}` : null,
                    text: e.text,
                    is_show_title: e.is_show_title,
                    is_bullet_mark: e.is_bullet_mark,
                    bullet_type: e.bullet_type,
                    flex_direction: e.flex_direction,
                    content_data: e.content_data
                }];
                
            }else{
                page_data.push({
                    title: e.title,
                    sub_title: e.sub_title,
                    main_img: e.main_img ? `${BaseURL + e.main_img}` : null,
                    text: e.text,
                    is_show_title: e.is_show_title,
                    is_bullet_mark: e.is_bullet_mark,
                    bullet_type: e.bullet_type,
                    flex_direction: e.flex_direction,
                    content_data: e.content_data
                });
            }
        })
        setPageData((prev) => page_data)
        return false
    }
    const GetPageData = async() => {
        
        try{
            let respone = (await axios.get(`${BaseURL}api/v1/get_curr_page/${id}/`)).data;
            
            setIsLoading(SortPageData(respone));
        }catch(err){
            alert("Ошибка загрузки страницы")
        }
    }
    useEffect(() => {
        GetPageData();
    },[])


    return(
        <Container>
            {
                !isLoading  && pageData && (
                    <>
                        {  

                            pageData.map((e) => (
                                <>
                                    {
                                        e.title && e.is_show_title ? (<Title $isDarkTheme={SiteStore.CheckDarkMode()}>{e.title}</Title>) : null
                                    }
                                    {
                                        e.main_img ? (
                                            <MainImg>
                                                <Img src={`${e.main_img}`} alt='logo' />
                                            </MainImg>
                                        ) : null
                                    }
                                    {
                                        e.text ? (
                                            <MainText>
                                                <SubTitle $isDarkTheme={SiteStore.CheckDarkMode()}>
                                                    {e.text}
                                                </SubTitle>
                                            </MainText>
                                        ) : null
                                    }
                                    {
                                        e.content_data.length ? (
                                            <>
                                                {
                                                    e.content_data.map((element) => (
                                                        <MainText>
                                                            <AdvantListItem
                                                                bullet_type={e.bullet_type}
                                                                bullet={ element.bullet && e.is_bullet_mark ? element.bullet : element.bullet_image_url}
                                                                subtitle={element.text}
                                                            />
                                                        </MainText>
                                                    ))
                                                }
                                            </>
                                        ) : null
                                    }
                                </>
                            ))

                        }
                    </>
                )
            }
        </Container>
    )
})


const Title = styled.div`
  font-family: "San Francisco Pro Display Semibold";
  font-style: normal;
  font-weight: 600;
  font-size: 24px;
  line-height: 130%;
  color: ${(props) => (props.$isDarkTheme ? "#ECF1F4" : "#676767")};
  @media screen and (max-width: 415px) {
    font-size: 20px;
  }`;

const MainImg = styled.div`
  @media screen and (max-width: 415px) {
    display: flex;
    align-items: center;
    width: calc(100% - 0px);
  }
  
  `;

const Img = styled.img`
  border-radius: 20px;
  max-width:100%;
  object-fit:cover;
  @media screen and (max-width: 415px) {
    width: 100%;
    height: 200px;
  }
  @media screen and (max-height: 415px){
    min-width: 0;
      max-width: 100%;
      object-fit: cover;
      min-height:280px;
  }
  `;

const MainText = styled.div`
  max-width: 980px;
  display: flex;
  flex-direction:column;
  gap: 16px;`;

const SubTitle = styled.div`
  font-size: 16px;
  font-weight: 400;
  line-height: 24.82px;
  color: ${props => props.$isDarkTheme ? "#ECF1F4" : "#000"};
  text-align: justify;
  @media screen and (max-width: 415px) {
    font-size: 14px;
    line-height: 21.72px;
    text-align: left;
  }`;