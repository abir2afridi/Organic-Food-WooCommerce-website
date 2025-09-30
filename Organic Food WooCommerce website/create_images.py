import base64
from PIL import Image, ImageDraw, ImageFont
import io
import os

def create_food_image(width, height, color, text, filename):
    # Create image with background color
    img = Image.new('RGB', (width, height), color)
    draw = ImageDraw.Draw(img)
    
    # Try to use a font, fallback to default if not available
    try:
        font = ImageFont.truetype("arial.ttf", size=min(width, height) // 8)
    except:
        font = ImageFont.load_default()
    
    # Get text dimensions and center it
    bbox = draw.textbbox((0, 0), text, font=font)
    text_width = bbox[2] - bbox[0]
    text_height = bbox[3] - bbox[1]
    x = (width - text_width) // 2
    y = (height - text_height) // 2
    
    # Draw text
    draw.text((x, y), text, fill='white', font=font)
    
    # Save image
    img.save(filename, 'JPEG', quality=85)
    print(f"Created {filename}")

# Create images directory if it doesn't exist
os.makedirs('images', exist_ok=True)

# Create food images
create_food_image(600, 400, (255, 140, 0), 'Fresh Organic Bowl', 'images/hero-food-bowl.jpg')
create_food_image(200, 150, (205, 92, 92), 'Fresh Meat', 'images/meat.jpg')
create_food_image(200, 150, (255, 215, 0), 'Fresh Fruits', 'images/fruits.jpg')
create_food_image(200, 150, (50, 205, 50), 'Vegetables', 'images/vegetables.jpg')
create_food_image(200, 150, (32, 178, 170), 'Organic', 'images/organic.jpg')
create_food_image(400, 400, (255, 165, 0), 'Orange Juice', 'images/orange-juice.jpg')
create_food_image(60, 60, (255, 99, 71), '🍅', 'images/tomato.jpg')
create_food_image(60, 60, (205, 92, 92), '🥩', 'images/meat-product.jpg')
create_food_image(60, 60, (255, 215, 0), '🍌', 'images/banana.jpg')
create_food_image(60, 60, (139, 0, 0), '🥩', 'images/steak.jpg')
create_food_image(60, 60, (255, 165, 0), '🥕', 'images/carrot.jpg')
create_food_image(60, 60, (153, 50, 204), '🍇', 'images/grape-juice.jpg')

print("All food images created successfully!")