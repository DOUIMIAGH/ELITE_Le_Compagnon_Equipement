<?php

namespace App\DataFixtures;

use App\Entity\Product;
use App\Entity\Review;
use Doctrine\Bundle\FixturesBundle\Fixture;
use Doctrine\Persistence\ObjectManager;

class ProductFixtures extends Fixture
{
    public function load(ObjectManager $manager): void
    {
        $products = [
            [
                'name' => 'Casque vélo Ville 100 Noir BTWIN',
                'price' => 14.99,
                'description' => 'Casque vélo urbain ajustable par molette.',
                'image' => '/images/img1.png',
                'category' => 'Vélo',
                'stock' => 20
            ],
            [
                'name' => 'Chaussettes vélo 900 Hiver',
                'price' => 9.99,
                'description' => 'Chaussettes chaudes pour vélo par temps froid.',
                'image' => '/images/img2.png',
                'category' => 'Vélo',
                'stock' => 11
            ],
            [
                'name' => 'Chaussure de rugby RS15 Elite Terrain gras',
                'price' => 98,
                'description' => 'Une chaussure en cuir pour une agilité exceptionnelle, conçue en partie avec des matières recyclées.',
                'image' => '/images/img3.png',
                'category' => 'Football',
                'stock' => 12
            ],
            [
                'name' => 'Ballon de football hybride F900 FIFA Basic',
                'price' => 24.99,
                'description' => 'Ballon de football taille 5 certifié FIFA Basic pour entraînements et matchs.',
                'image' => '/images/img4.png',
                'category' => 'Football',
                'stock' => 30
            ],
            [
                'name' => 'Tapis de fitness 500 confort 10 mm',
                'price' => 19.99,
                'description' => 'Tapis épais et confortable idéal pour le yoga et le fitness.',
                'image' => '/images/img5.png',
                'category' => 'Fitness',
                'stock' => 25
            ],
            [
                'name' => 'Chaussures running homme Run Active',
                'price' => 39.99,
                'description' => 'Chaussures confortables et amortissantes pour débuter la course à pied.',
                'image' => '/images/img6.png',
                'category' => 'Running',
                'stock' => 18
            ],
            [
                'name' => 'Sac à dos randonnée NH100 20L',
                'price' => 12.99,
                'description' => 'Sac à dos léger et pratique pour vos randonnées occasionnelles.',
                'image' => '/images/img7.png',
                'category' => 'Randonnée',
                'stock' => 40
            ],
            [
                'name' => 'Raquette de tennis TR160 Graphite',
                'price' => 59.99,
                'description' => 'Raquette légère et maniable pour joueurs intermédiaires.',
                'image' => '/images/img8.png',
                'category' => 'Tennis',
                'stock' => 15
            ],
            [
                'name' => 'Gants de boxe 120 noir',
                'price' => 29.99,
                'description' => 'Gants confortables pour débuter la boxe anglaise.',
                'image' => '/images/img8.png',
                'category' => 'Boxe',
                'stock' => 22
            ],
            [
                'name' => 'Veste imperméable randonnée MH100',
                'price' => 24.99,
                'description' => 'Veste légère et imperméable pour randonnée par temps pluvieux.',
                'image' => '/images/veste-rando.jpg',
                'category' => 'Randonnée',
                'stock' => 17
            ],
            [
                'name' => 'Short basketball adulte T500',
                'price' => 14.99,
                'description' => 'Short respirant et léger pour la pratique du basketball.',
                'image' => '/images/short-basket.jpg',
                'category' => 'Basketball',
                'stock' => 28
            ],
            [
                'name' => 'Haltère musculation 5 kg',
                'price' => 15.99,
                'description' => 'Haltère en fonte recouverte idéale pour entraînement à domicile.',
                'image' => '/images/halteres-5kg.jpg',
                'category' => 'Musculation',
                'stock' => 35
            ],
        ];

        foreach ($products as $data) {
            $product = new Product();
            $product->setName($data['name']);
            $product->setPrice($data['price']);
            $product->setDescr($data['description']);
            $product->setImage($data['image']);
            $product->setCat($data['category']);
            $product->setStock($data['stock']);

            // Crée 1 à 3 avis aléatoires pour chaque produit
            $reviewCount = rand(1, 3);
            for ($i = 1; $i <= $reviewCount; $i++) {
                $review = new Review();
                $review->setComment("Avis n°$i pour {$data['name']}");
                $review->setRating(rand(1, 5));
                $review->setCreatedAt(new \DateTime('-'.rand(0, 30).' days'));

                // Relation bidirectionnelle
                $product->addReview($review);

                $manager->persist($review);
            }

            $manager->persist($product);
        }

        $manager->flush();
    }
}
