import './shrinkage-estimate/shrinkage-estimate.js?v=23';
import './pattern-scale/pattern-scale.js?v=23';
import './thread-contrast/thread-contrast.js?v=23';
import './bobbin-winder/bobbin-winder.js?v=23';
import './pleat-planner/pleat-planner.js?v=23';
import './size-chart/size-chart.js?v=18';
import './sleeve-length/sleeve-length.js?v=18';
import './collar-shape/collar-shape.js?v=18';
import './hem-circumference/hem-circumference.js?v=18';
import './waist-band/waist-band.js?v=18';
import './notch-pair/notch-pair.js?v=13.1';
import './textile-patchwork/textile-patchwork.js?v=13.1';
import './fit-profile/fit-profile.js?v=13.1';
import './ease-calculator/ease-calculator.js?v=13.1';
import './length-converter/length-converter.js?v=13.1';
import './bias-angle/bias-angle.js';
import './grainline-compass/grainline-compass.js';
import './button-spacing/button-spacing.js';
import './pattern-mirror/pattern-mirror.js';
import './pocket-placement/pocket-placement.js';
import './seam-allowance/seam-allowance.js';
import './fabric-selector/fabric-selector.js';
import './pattern-fold/pattern-fold.js';
const input=document.querySelector('#search'),category=document.querySelector('#category'),count=document.querySelector('#count'),entries=[...document.querySelectorAll('.entry')];
function filter(){let text=input.value.toLowerCase().trim(),n=0;for(const e of entries){e.hidden=!(e.textContent.toLowerCase().includes(text)&&(!category.value||e.dataset.category===category.value));if(!e.hidden)n++}count.textContent=n+' of '+entries.length+' components'}
input.addEventListener('input',filter);category.addEventListener('change',filter);document.querySelector('#reset').addEventListener('click',()=>{input.value='';category.value='';filter();input.focus()});filter()
