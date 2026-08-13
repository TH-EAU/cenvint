import { Accordion, Box, Container, Grid, HStack, Span, Text } from "@chakra-ui/react"
import RedHeading from "../components/redHeading"

interface training {
    value: string,
    title: string,
    content: string
}

const trainings: training[] = [
    {
        value: "a",
        title: "Boxe anglaise",
        content: "Le club a commencé depuis 2010 la pratique de la boxe anglaise, avec ses deux champions, Cédrick et Michael Peynaud qui pratiquent cette discipline en neo pro. Cédrick Peynaud est devenu champion du beneluxe et champion d'Europe IBF professionel avec son entraîneur Philippe MAGNOL au club Cenvint Paris 13"
    },
    {
        value: "b",
        title: "Savate Boxe Française",
        content: "Le club CenvintParis13 a eu de nombreux champions de France enfants et même le privilège d’avoir 4 enfants champions de France la même année ou être le seul club à avoir la même année 2 filles et 2 garçons enfants en finales. En junior le club aussi a eu plusieurs champions de France et même une année a avoir 5 boxeurs en finale junior. Pour les adultes le club a vue un ses éleves être champion du Monde et même être le plus jeune champion du monde de l’histoire de la Savate grâce à l’intelligence de notre entraineur Philippe Magnol qui la surclassé de Junior à Espoir ou il a été champion la même année ect….En ce moment Monica Torchio est au club, avec à son actif un titre de championne de France enfants cadet et minime, un titre de vice championne du Monde sénior assaut en 2008, elle aussi surclassée car étant juste junior a l’époque (18ans), vice championne du Monde Universitaire 2010 et 1/2 finaliste au championnat du Monde 2010. En combat Ismail Traoré a fini vice champion du Monde junior en Serbie en 2009. Nous pouvons constaté que le club est dynamique en Savate boxe Française grâce au compétence de notre entraineur Philippe MAGNOL, qui peut ainsi utilisé s’est compétence pour nos loisir, leur en faire profiter dans leur cours . Philippe MAGNOL a même donné des stages de Savate et travaillé pour les fédérations en Italie, Serbie, Bulgarie, Sénégal, Mexique, Algérie et Colombie."
    },
    {
        value: "c",
        title: "Muay Thaï",
        content: "Depuis 2009, le club s’est mit au Muay Thaï et Michaël PEYNAUD a perdu un championnat du Monde de très peu a Londre en 2011. Le club Cenvint progresse de jour en jour dans cette discipline en travaillant avec de prestigieux boxeurs Thailandais comme SUNLUCK KASIN et d’autres grands champions. C’est avec plaisir que le club Cenvint organise des stages en boxe Thaïlandaise et travaille en partenariat avec les instances Thaïlandaises. Le club Cenvint devrait monter un stage pour la thaïlande au cours de la saison 2014-2015 pour perfectionner ses boxeurs et aussi pour découvrir ce manifique pays."
    },
    {
        value: "d",
        title: "Kick Boxing",
        content: "le club a gagné de nombreux titres enfants et réalisé l’exploit, une année, de gagné 4 titres sur 5 chez les filles avec un total de 12 titres de champions et championnes chez les enfants la même année. Pour les adultes, nous sommes le club a avoir eu, les plus jeunes champions de France classe A Michael et Cédric Peynaud à 20ans leurs entraineur Philippe MAGNOL les surclassant directement après les juniors, les mettant directement en A catégorie champion. En palmarès nous avons eu de nombreux champions de france enfants et adultes , 2 champion d'europe, 2 champion du monde dans deux fédérations WKA et ISKA, et une championne d'europe et du monde."
    },
    {
        value: "e",
        title: "Full Contact",
        content: "Loisir et compétition après avoir gagné de nombreux titres de champion de France enfants le club CenvintParis13 a gagné deux années de suite la coupe de meilleur club ile de France enfants, de nombreux titres juniors adultes et pour finir le Titre suprême de championne du Monde pour Anne Laure Gaudry en 2007.Et nous avons aussi organisé à Paris 13, plusieurs championnats du monde ISKA et WKA pour Cédrick et Michael qui sont sortis victorieux avec les deux ceintures mondiales."
    },
    {
        value: "f",
        title: "Kick Boxing Japonais (K1)",
        content: "Le club ayant commencé au début du K1 en france, fait parti des premiers protagonistes à boxer en K1 en France. Le club a eu de nombreux champions de france adultes et enfants en K1, 1 champion d'europe, 2 champions du monde et 1 championne du monde WKA ISKA. Avec nos champions nous avons même été boxer deux fois à Tokyo au Japon."
    }
]

const Training = () => {
    return (
        <Container maxW={{ base: "container.sm", md: "container.lg", lg: "container.xl" }}>
            <RedHeading>Loisir et compétition</RedHeading>
            <HStack>
                <Box rounded="full" width={2} h={2} bgColor="brand.500" />
                <Text>Le club propose un entrainement dans les disciplines suivantes</Text>
            </HStack>
            <Accordion.Root collapsible defaultValue={["a"]}>
                <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }} gap={5} mt={4}>

                    {trainings.map(((t, k) => (
                        <Accordion.Item key={k} value={t.value} p={5} border="1px solid" borderColor="brand.100" rounded="2xl" >
                            <Accordion.ItemTrigger>
                                <Span flex="1">{t.title}</Span>
                                <Accordion.ItemIndicator />
                            </Accordion.ItemTrigger>
                            <Accordion.ItemContent>
                                <Accordion.ItemBody>{t.content}</Accordion.ItemBody>
                            </Accordion.ItemContent>
                        </Accordion.Item>
                    )))}
                </Grid>
            </Accordion.Root>
        </Container>
    )
}

export default Training