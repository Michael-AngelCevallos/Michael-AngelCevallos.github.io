// Copy any entry to add a project. Order here controls the gallery.
// images can contain local filenames, or numbers for the original img/*.png gallery.
const projects=[
{
 name:'OpenGL Desktop',areas:['graphics', 'api'],category:'Graphics',tags:['C++','OpenGL','GLSL'],
 summary:'A 3D desk scene with camera controls, textured objects, and adjustable perspective.',
 story:'I broke a desk setup into simple shapes. A box became the speaker housing, a cylinder formed the driver, and a torus gave it a rim. I used UV scaling to repeat the desk texture and shader uniforms to control how materials respond to light. The camera supports mouse look, six directions of movement, and switching between perspective and orthographic views.',
 images:['desk.svg'],caption:'Concept illustration of the scene · CS 330'
},
{
 name:'EntryLevelCoder',areas:['full', 'front', 'back', 'data'],category:'Web',tags:['Java','Spring Boot','MySQL'],
 summary:'A full-stack job board for developers looking for their first software role.',
 story:'I worked on a four-person team to build the job board from the ground up. We planned the work in Scrum sprints and connected a Java and Spring Boot backend to a responsive interface. The gallery follows the path from discovering an opening to creating and editing a candidate profile.',
 images:[0,1,2,3,4,5,6,7]
},
{
 name:'Course Planner',areas:['algorithms'],category:'Systems',tags:['C++','Binary search tree'],
 summary:'A command-line tool for looking up course prerequisites and sorting a catalog.',
 story:'I compared the runtime and memory costs of vectors, hash tables, and binary search trees. I chose a tree keyed by course number so an in-order traversal could print a sorted catalog. The program reads records from CSV and lets an advisor look up one course at a time. One tradeoff is that sorted input can produce an unbalanced tree and slow down lookups.',
 images:['tree.svg'],caption:'Illustration of course keys in a binary search tree',repo:'CS300-Portfolio'
},
{
 name:'Dungeon Maneuver',areas:['algorithms'],category:'Games',tags:['Python','Game logic'],theme:'code',
 summary:'A text adventure where movement and inventory choices determine the outcome.',
 story:'I mapped the room connections and win conditions in a flowchart before writing the game loop in Python. Each turn uses the current room and inventory to determine what the player can do next.',
 images:[15,16,17,18,19],repo:'TextBasedGame.py'
},
{
 name:'Skate Storefront',areas:['front'],category:'Web',tags:['JavaScript','Bootstrap'],theme:'skate',
 summary:'A responsive skateboard storefront with category tabs and product highlights.',
 story:'I designed a product page around the way someone browses a skate shop. A featured board leads into deck categories, brand cards, and pricing. Bootstrap handles the grid while JavaScript tracks which category is selected.',
 images:[12,13,14],repo:'skate-website'
},
{
 name:'Code-Rad',areas:['front'],category:'Web',tags:['HTML','CSS Grid','Bootstrap'],theme:'rad',
 summary:'A responsive landing page built from a set of static design references.',
 story:'I translated reference images into a working website. The main challenge was preserving the visual hierarchy as the screen narrowed. I used CSS Grid and Bootstrap to rearrange features and pricing sections across screen sizes.',
 images:[8,9,10,11],repo:'Coderad-Project'
},
{
 name:'Software Security',areas:['security'],category:'Systems',tags:['Java','Maven','OWASP'],
 summary:'Java coursework exploring application security and dependency review.',
 story:'I used Eclipse and Maven to work through software security projects at SNHU. The repository collects the project work and supporting resources for reviewing Java applications with OWASP guidance.',
 images:['security.svg'],repo:'CS305-Software-Security'
}
];
